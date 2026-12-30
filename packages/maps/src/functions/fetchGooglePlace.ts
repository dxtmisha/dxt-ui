/// <reference types="google.maps" />

/** Fields requested for every place, they affect billing / Запрашиваемые поля места, влияют на стоимость запроса */
export const GOOGLE_PLACE_FIELDS = [
  'id',
  'displayName',
  'formattedAddress',
  'addressComponents',
  'location',
  'viewport',
  'types'
] as const

/**
 * Loads the data of a Google place that is used by the package.
 *
 * Загружает данные места Google, используемые пакетом.
 * @param place place with an identifier / место с идентификатором
 * @returns the same place with data / то же место с данными
 */
export async function fetchGooglePlace(
  place: google.maps.places.Place
): Promise<google.maps.places.Place> {
  await place.fetchFields({ fields: [...GOOGLE_PLACE_FIELDS] })
  return place
}
