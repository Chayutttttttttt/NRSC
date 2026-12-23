// Navigation state only. Authorization must be enforced by the backend.
export function readPartyId(storage) {
  if (storage.getItem('isPartyLoggedIn') !== 'true') return null;
  try {
    const id = JSON.parse(storage.getItem('partyData'))?.id;
    return typeof id === 'string' && id ? id : null;
  } catch {
    return null;
  }
}

export function savePartyId(storage, id) {
  storage.setItem('partyData', JSON.stringify({ id }));
  storage.setItem('isPartyLoggedIn', 'true');
}
