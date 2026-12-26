import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'

import { NavigationPanelList } from '../NavigationPanelList'
import type { NavigationPanelProps } from '../props'

const make = (props: NavigationPanelProps) => new NavigationPanelList(reactive(props) as NavigationPanelProps)

const labels = (list: unknown): unknown[] => (list as Record<string, unknown>[]).map(item => item.label)

describe('NavigationPanelList', () => {
  it('builds the short label from labelShort or the initials of the first two words', () => {
    const list = make({
      listTop: [
        { value: 1, label: 'My profile settings' },
        { value: 2, label: 'Dashboard' },
        { value: 3, label: '  quản   trị ' },
        { value: 4, label: '🚀 Launch' },
        { value: 5, label: 'Long name', labelShort: 'Short' },
        { value: 6, label: '🇻🇳 Vietnam' }
      ]
    })

    expect(labels(list.topShort.value)).toEqual(['MP', 'D', 'QT', '🚀L', 'Short', '🇻🇳V'])
  })

  it('shows only the icon of an item without labelShort', () => {
    const list = make({
      listTop: [
        { value: 1, label: 'My profile', icon: 'person' },
        { value: 2, label: 'My profile', labelShort: 'Me', icon: 'person' },
        { value: 3, label: 'My profile', icon: '' },
        { type: 'group', label: 'Team management', icon: 'group', value: [{ value: 'm', label: 'All members' }] },
        { type: 'subtitle', value: 's', label: 'Workspace', icon: 'work' }
      ] as never
    })

    expect(labels(list.topShort.value)).toEqual(['', 'Me', 'MP', '', 'Workspace'])
    expect(list.topShort.value).toMatchObject([
      { 'aria-label': 'My profile', 'title': 'My profile', 'icon': 'person' },
      {},
      {},
      { 'aria-label': 'Team management' },
      {}
    ])
    expect(labels(list.top.value)).toEqual(['My profile', 'My profile', 'My profile', 'Team management', 'Workspace'])
  })

  it('leaves an item with an icon and without a label as it is', () => {
    const list = make({ listTop: [{ value: 'add', icon: 'add' }] as never })

    expect(list.topShort.value).toEqual([{ value: 'add', icon: 'add' }])
  })

  it('keeps the full label for the full view and as a hint in the compact view', () => {
    const list = make({ listTop: [{ value: 1, label: 'User list', labelShort: 'Users' }] })

    expect(list.top.value).toEqual([{ value: 1, label: 'User list' }])
    expect(list.topShort.value).toEqual([
      { 'value': 1, 'label': 'Users', 'aria-label': 'Users, User list', 'title': 'User list' }
    ])
  })

  it('does not change the source items', () => {
    const source = [{ value: 1, label: 'User list', labelShort: 'Users' }]
    const list = make({ listTop: source })

    expect(labels(list.topShort.value)).toEqual(['Users'])
    expect(source).toEqual([{ value: 1, label: 'User list', labelShort: 'Users' }])
  })

  it('keeps the record format and reads the custom label key', () => {
    const list = make({
      keyLabel: 'name',
      listBottom: { help: { value: 'help', name: 'Help center' } as never }
    })

    expect(list.bottomShort.value).toMatchObject({ help: { value: 'help', name: 'HC' } })
  })

  it('shortens only the head of a nested menu', () => {
    const list = make({
      listTop: [{
        type: 'menu',
        label: 'More actions',
        value: [{ value: 'a', label: 'Export data', labelShort: 'Export' }]
      }]
    })

    expect(list.topShort.value).toMatchObject([
      { label: 'MA', value: [{ value: 'a', label: 'Export data' }] }
    ])
    expect(JSON.stringify(list.topShort.value)).not.toContain('labelShort')
  })

  it('leaves service items untouched and accepts empty lists', () => {
    const list = make({ listTop: [{ type: 'html', value: 'x', label: '<b>Bold text</b>' }] })

    expect(labels(list.topShort.value)).toEqual(['<b>Bold text</b>'])
    expect(list.bottom.value).toBeUndefined()
    expect(list.bottomShort.value).toBeUndefined()
  })

  it('shortens a group head, but a subtitle only by its own short label', () => {
    const list = make({
      listTop: [
        { type: 'subtitle', value: 's1', label: 'Workspace title' },
        { type: 'subtitle', value: 's2', label: 'Workspace title', labelShort: 'Work' },
        { type: 'group', label: 'Team management', value: [{ value: 'm', label: 'All members' }] },
        { type: 'menu-group', label: 'Account', labelShort: 'Me', value: [] }
      ]
    })

    expect(labels(list.topShort.value)).toEqual(['Workspace title', 'Work', 'TM', 'Me'])
  })

  it('keeps the text of the badge in the accessible name of a shortened item', () => {
    const list = make({
      listTop: [
        { value: 1, label: 'Incoming messages', badge: '5' },
        { value: 2, label: 'Archive', badge: 0 },
        { value: 3, label: 'Explore', badge: { label: '9' } },
        { value: 4, label: 'Updates', badge: { dot: true } }
      ] as never
    })

    expect(list.topShort.value).toMatchObject([
      { 'aria-label': 'IM 5, Incoming messages', 'title': 'Incoming messages' },
      { 'aria-label': 'A 0, Archive' },
      { 'aria-label': 'E 9, Explore' },
      { 'aria-label': 'U, Updates' }
    ])
  })

  it('keeps the visible short label in the accessible name when the full one does not contain it', () => {
    const list = make({
      listTop: [
        { value: 1, label: 'Incoming messages', labelShort: 'Inbox', badge: '5' },
        { value: 2, label: 'Incoming messages', labelShort: 'Inbox', icon: 'inbox', badge: '5' },
        { value: 3, label: 'Home page', labelShort: 'home' }
      ] as never
    })

    expect(list.topShort.value).toMatchObject([
      { 'label': 'Inbox', 'aria-label': 'Inbox 5, Incoming messages', 'title': 'Incoming messages' },
      { 'label': 'Inbox', 'aria-label': '5 Inbox, Incoming messages', 'title': 'Incoming messages' },
      { 'aria-label': 'Home page' }
    ])
  })

  it('keeps generated initials in the accessible name when they are not a substring of the label', () => {
    const list = make({
      listTop: [
        { value: 1, label: 'Without icon' }
      ]
    })

    expect(list.topShort.value).toMatchObject([
      { 'label': 'WI', 'aria-label': 'WI, Without icon', 'title': 'Without icon' }
    ])
  })
})
