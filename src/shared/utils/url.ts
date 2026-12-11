export const getCurrentActId = (href = window.location.href) => {
  const url = new URL(href);
  const searchActId = url.searchParams.get('act_id');
  if (searchActId) {
    return searchActId;
  }

  const hashQueryIndex = url.hash.indexOf('?');
  if (hashQueryIndex !== -1) {
    const hashParams = new URLSearchParams(url.hash.slice(hashQueryIndex + 1));
    return hashParams.get('act_id') ?? '';
  }

  return '';
};
export const getUrlLocale = () => {
  const browserLocale = navigator.language;
  const localeSplit = browserLocale.split('-');
  if (localeSplit.length === 3) {
    localeSplit.splice(1, 1);
  }

  return localeSplit.join('-').toLowerCase();
};

export const hasRegistrationFlag = (): boolean => {
  return new URL(window.location.href).searchParams.get('h') === 'true';
};

export const buildRegistrationUrl = (): string => {
  const url = new URL(window.location.href);
  url.searchParams.set('h', 'true');
  return url.toString();
};

export const removeRegistrationFlag = (): string => {
  const url = new URL(window.location.href);
  url.searchParams.delete('h');
  return url.toString();
};
