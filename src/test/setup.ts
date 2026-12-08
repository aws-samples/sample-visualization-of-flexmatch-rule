// jsdom does not implement the browser APIs that React Flow uses for layout.
// Provide minimal stubs so the panels can render in tests.

class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
}

if (!("ResizeObserver" in globalThis)) {
    Object.defineProperty(globalThis, "ResizeObserver", { value: ResizeObserverStub, writable: true });
}

if (!("DOMMatrixReadOnly" in globalThis)) {
    class DOMMatrixReadOnlyStub {
        m22: number;
        constructor(transform?: string) {
            const scale = transform?.match(/scale\(([^)]+)\)/)?.[1];
            this.m22 = scale !== undefined ? Number(scale) : 1;
        }
    }
    Object.defineProperty(globalThis, "DOMMatrixReadOnly", { value: DOMMatrixReadOnlyStub, writable: true });
}
