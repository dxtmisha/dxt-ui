// md5:412345db4e343e6f0187375f07f67028 true
/**
 * Creates a Nitro / H3 route handler for soft-deleting a CMS role (`DELETE /roles/:id`); delegates validation and soft-deletion to `apiCmsRoleDelete`.
 * @keywords createCmsRoleDeleteHandler, cms role delete, nitro h3 handler, route handler, soft delete, DELETE /roles/:id
 */
export declare function createCmsRoleDeleteHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>>;