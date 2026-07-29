export function unwrapData(value) {
  return value?.response?.data ?? value?.data ?? value?.result ?? value;
}

export function toArray(value) {
  const data = unwrapData(value);
  if (Array.isArray(data)) return data;
  return data?.items ?? data?.cartItems ?? data?.products ?? data?.categories ?? data?.orders ?? data?.users ?? [];
}

export function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.title ||
    error?.message ||
    "Something went wrong"
  );
}
