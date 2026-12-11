// leva o foco ao título da seção visível, sem mexer na rolagem
export function focusPageTitle() {
  document.querySelector('main h1')?.focus({ preventScroll: true });
}
