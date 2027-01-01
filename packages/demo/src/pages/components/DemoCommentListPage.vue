<script setup lang="ts">
import { ref } from 'vue'
import type { CommentListData } from '@dxtmisha/constructor/CommentList'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type CommentId = string | number

const createList = (): CommentListData[] => [
  {
    id: 1,
    authorName: 'Anna Nguyen',
    avatar: toDemoPicture(1),
    time: '3 hours ago',
    rating: 5,
    content: 'Excellent product, I recommend it.',
    likeable: true,
    replyable: true,
    removable: true,
    likes: 4,
    replies: [
      {
        id: 2,
        authorName: 'Support',
        time: '2 hours ago',
        content: 'Thank you for the review!',
        likeable: true,
        replyable: true,
        removable: true,
        replies: [
          {
            id: 3,
            authorName: 'Boris',
            time: '1 hour ago',
            content: 'Does it come in other colors?',
            replyable: true,
            removable: true,
            replies: [
              { id: 4, authorName: 'Support', time: 'now', content: 'Yes, in blue and green.', replyable: true, removable: true }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    authorName: 'Chi',
    time: 'Yesterday',
    rating: 3,
    content: 'Delivery took a week.',
    likeable: true,
    replyable: true,
    removable: true
  }
]

const { eventName, onEvent } = useDemoEvent()
const list = ref<CommentListData[]>(createList())
const maxDepth = ref<number>(2)
const replyingId = ref<CommentId>()
const lastPayload = ref<string>('None')
let nextId = 100

const updateTree = (
  items: readonly CommentListData[],
  id: CommentId,
  change: (item: CommentListData) => CommentListData | undefined
): CommentListData[] => {
  return items.flatMap((item) => {
    const next = item.id === id ? change(item) : item

    return next ? [{ ...next, replies: updateTree(next.replies ?? [], id, change) }] : []
  })
}

const onLike = (liked: boolean, id: CommentId): void => {
  onEvent('like', liked, id)
  lastPayload.value = `like ${id}: ${liked}`
  list.value = updateTree(list.value, id, item => ({
    ...item,
    liked,
    likes: Number(item.likes ?? 0) + (liked ? 1 : -1)
  }))
}

const onReply = (id: CommentId): void => {
  onEvent('reply', id)
  lastPayload.value = `reply ${id}`
  replyingId.value = id
}

const onRemove = (id: CommentId): void => {
  onEvent('remove', id)
  lastPayload.value = `remove ${id}`
  list.value = updateTree(list.value, id, () => undefined)
}

const sendReply = (id: CommentId): void => {
  list.value = updateTree(list.value, id, item => ({
    ...item,
    replies: [
      ...(item.replies ?? []),
      { id: nextId++, authorName: 'You', time: 'now', content: 'A new reply.', likeable: true, replyable: true, removable: true }
    ]
  }))
  replyingId.value = undefined
}

const reset = (): void => {
  list.value = createList()
  maxDepth.value = 2
  replyingId.value = undefined
  lastPayload.value = 'None'
}
</script>

<template>
  <D1Page label="CommentList">
    <D1Section description="Comments and reviews with nested replies">
      <D1Group label="Interactive: like, reply form, delete, maxDepth">
        <DemoFlex>
          <D1Button label="maxDepth: 0" size="sm" outline @click="maxDepth = 0"/>
          <D1Button label="maxDepth: 1" size="sm" outline @click="maxDepth = 1"/>
          <D1Button label="maxDepth: 2" size="sm" outline @click="maxDepth = 2"/>
          <D1Button label="maxDepth: 5" size="sm" outline @click="maxDepth = 5"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <D1CommentList
          :list="list"
          :max-depth="maxDepth"
          aria-label="Reviews"
          data-testid="interactive"
          @like="onLike"
          @reply="onReply"
          @remove="onRemove"
        >
          <template #reply="{ id }">
            <DemoFlex v-if="id !== undefined && id === replyingId">
              <D1Button label="Send reply" size="sm" @click="sendReply(id)"/>
              <D1Button label="Cancel" size="sm" text @click="replyingId = undefined"/>
            </DemoFlex>
          </template>
        </D1CommentList>
        <DemoValue label="maxDepth" :value="maxDepth"/>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last payload" :value="lastPayload"/>
      </D1Group>

      <D1Group label="Empty state">
        <DemoFlex>
          <DemoBox style="width: 260px">
            <D1CommentList :list="[]" data-testid="empty"/>
          </DemoBox>
          <DemoBox style="width: 260px">
            <D1CommentList :list="[]" text-comment-empty="Chưa có bình luận nào"/>
          </DemoBox>
          <DemoBox style="width: 260px">
            <D1CommentList :list="[]" data-testid="empty-slot">
              <template #empty>
                <D1Button label="Write the first comment" size="sm"/>
              </template>
            </D1CommentList>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Row slots, shared attributes and content after the list">
        <D1CommentList :list="createList()" :item-attrs="{ avatarAttrs: { size: 'xs' } }" data-testid="slots">
          <template #content="{ content }">
            <em>{{ content }}</em>
          </template>
          <template #actions>
            <D1Button label="Share" icon="share" size="xs" text/>
          </template>
          <D1Button label="Show more comments" size="sm" outline/>
        </D1CommentList>
      </D1Group>

      <D1Group label="Narrow container (320px), RTL and dark mode">
        <DemoFlex>
          <DemoBox style="width: 320px">
            <D1CommentList :list="createList()" :max-depth="5" data-testid="narrow"/>
          </DemoBox>
          <DemoBox style="width: 320px">
            <D1CommentList dir="rtl" :list="createList()"/>
          </DemoBox>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="width: 320px">
            <D1CommentList :list="createList()"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
