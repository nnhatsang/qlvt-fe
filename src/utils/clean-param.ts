export const cleanParams = (params: Record<string, any>) => {
  const newParams = { ...params };
  Object.keys(newParams).forEach((key) => {
    if (newParams[key] === '' || newParams[key] === undefined || newParams[key] === null) {
      delete newParams[key];
    }
  });
  return newParams;
};
