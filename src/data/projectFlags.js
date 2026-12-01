// Mock of the Admin 2 project-level flags exposed by the public API, keyed by activity ID.
export const mockProjectFlags = {
  '9990': { legal_domain_footer: true }
};

export const getProjectFlags = (activityId) => mockProjectFlags[activityId] ?? {};
