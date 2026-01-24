// import {
//   patchState,
//   signalStore,
//   withComputed,
//   withMethods,
//   withState,
//   withHooks,
// } from '@ngrx/signals';
// import { computed, effect, inject, signal } from '@angular/core';
// import { rxMethod } from '@ngrx/signals/rxjs-interop';
// import { Subject, pipe, tap } from 'rxjs';

// export interface LayoutConfig {
//   preset?: string;
//   primary?: string;
//   surface?: string | undefined | null;
//   darkTheme?: boolean;
//   menuMode?: string;
// }

// export interface MenuChangeEvent {
//   key: string;
//   routeEvent?: boolean;
// }

// export interface LayoutState {
//   staticMenuDesktopInactive: boolean;
//   overlayMenuActive: boolean;
//   configSidebarVisible: boolean;
//   staticMenuMobileActive: boolean;
//   menuHoverActive: boolean;
//   config: LayoutConfig;
//   transitionComplete: boolean;
// }

// export const initialState: LayoutState = {
//   staticMenuDesktopInactive: false,
//   overlayMenuActive: false,
//   configSidebarVisible: false,
//   staticMenuMobileActive: false,
//   menuHoverActive: false,
//   transitionComplete: false,
//   config: {
//     preset: 'Aura',
//     primary: 'emerald',
//     surface: null,
//     darkTheme: false,
//     menuMode: 'static',
//   },
// };

// export const LayoutStore = signalStore(
//   { providedIn: 'root' },
//   withState(initialState),
//   withComputed((store) => ({
//     // Theme computed (inverted logic from service)
//     theme: computed(() => (store.config().darkTheme ? 'light' : 'dark')),

//     // Check if sidebar is active
//     isSidebarActive: computed(() => store.overlayMenuActive() || store.staticMenuMobileActive()),

//     // Dark theme check
//     isDarkTheme: computed(() => store.config().darkTheme),

//     // Get primary color
//     getPrimary: computed(() => store.config().primary),

//     // Get surface color
//     getSurface: computed(() => store.config().surface),

//     // Check if overlay mode
//     isOverlay: computed(() => store.config().menuMode === 'overlay'),
//   })),
//   withMethods((store) => {
//     const configUpdate$ = new Subject<LayoutConfig>();
//     const overlayOpen$ = new Subject<void>();
//     const menuSource$ = new Subject<MenuChangeEvent>();
//     const resetSource$ = new Subject<boolean>();
//     let initialized = false;

//     return {
//       // Observables for external consumption
//       configUpdate$: configUpdate$.asObservable(),
//       overlayOpen$: overlayOpen$.asObservable(),
//       menuSource$: menuSource$.asObservable(),
//       resetSource$: resetSource$.asObservable(),

//       // Update layout configuration
//       updateConfig(config: Partial<LayoutConfig>) {
//         patchState(store, (state) => ({
//           config: { ...state.config, ...config },
//         }));
//         configUpdate$.next(store.config());
//       },

//       // Set transition complete state
//       setTransitionComplete(value: boolean) {
//         patchState(store, { transitionComplete: value });
//       },

//       // Toggle dark mode
//       toggleDarkMode(config?: LayoutConfig) {
//         const _config = config || store.config();
//         if (_config.darkTheme) {
//           document.documentElement.classList.add('app-dark');
//         } else {
//           document.documentElement.classList.remove('app-dark');
//         }
//       },

//       // Handle dark mode transition
//       handleDarkModeTransition(config: LayoutConfig) {
//         if ((document as any).startViewTransition) {
//           const transition = (document as any).startViewTransition(() => {
//             this.toggleDarkMode(config);
//           });

//           transition.ready
//             .then(() => {
//               this.onTransitionEnd();
//             })
//             .catch(() => {});
//         } else {
//           this.toggleDarkMode(config);
//           this.onTransitionEnd();
//         }
//       },

//       // Handle transition end
//       onTransitionEnd() {
//         patchState(store, { transitionComplete: true });
//         setTimeout(() => {
//           patchState(store, { transitionComplete: false });
//         });
//       },

//       // Check if desktop
//       isDesktop() {
//         return window.innerWidth > 991;
//       },

//       // Check if mobile
//       isMobile() {
//         return !this.isDesktop();
//       },

//       // Toggle menu
//       onMenuToggle() {
//         if (store.isOverlay()) {
//           patchState(store, (state) => ({
//             overlayMenuActive: !state.overlayMenuActive,
//           }));

//           if (store.overlayMenuActive()) {
//             overlayOpen$.next();
//           }
//         }

//         if (this.isDesktop()) {
//           patchState(store, (state) => ({
//             staticMenuDesktopInactive: !state.staticMenuDesktopInactive,
//           }));
//         } else {
//           patchState(store, (state) => ({
//             staticMenuMobileActive: !state.staticMenuMobileActive,
//           }));

//           if (store.staticMenuMobileActive()) {
//             overlayOpen$.next();
//           }
//         }
//       },

//       // Update config sidebar visibility
//       updateConfigSidebarVisible(visible: boolean) {
//         patchState(store, { configSidebarVisible: visible });
//       },

//       // Update menu hover active
//       updateMenuHoverActive(active: boolean) {
//         patchState(store, { menuHoverActive: active });
//       },

//       // Menu state change
//       onMenuStateChange(event: MenuChangeEvent) {
//         menuSource$.next(event);
//       },

//       // Reset
//       reset() {
//         resetSource$.next(true);
//         patchState(store, initialState);
//       },

//       // Initialize
//       initialize() {
//         initialized = true;
//         this.toggleDarkMode();
//       },

//       // Handle config change (for effects)
//       _handleConfigChange(config: LayoutConfig, isInitialized: boolean) {
//         if (!isInitialized) {
//           return;
//         }
//         this.handleDarkModeTransition(config);
//       },
//     };
//   }),
//   withHooks({
//     onInit(store) {
//       // Effect to handle config updates
//       effect(() => {
//         const config = store.config();
//         if (config) {
//           // Emit config update
//           store.configUpdate$.subscribe(); // trigger observable
//         }
//       });

//       // Effect to handle dark mode transitions
//       let initialized = false;
//       effect(() => {
//         const config = store.config();

//         if (!initialized || !config) {
//           initialized = true;
//           store.initialize();
//           return;
//         }

//         store._handleConfigChange(config, initialized);
//       });
//     },
//   })
// );
