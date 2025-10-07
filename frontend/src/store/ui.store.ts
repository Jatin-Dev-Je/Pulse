export type UIStoreState = {
  sidebarOpen: boolean;
  isLoading: boolean;
};

const state: UIStoreState = {
  sidebarOpen: true,
  isLoading: false,
};

export function toggleSidebar() {
  state.sidebarOpen = !state.sidebarOpen;
}

export function setLoading(isLoading: boolean) {
  state.isLoading = isLoading;
}

export function getUIState() {
  return state;
}
