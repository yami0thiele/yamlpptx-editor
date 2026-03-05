/* tslint:disable */
/* eslint-disable */

/**
 * PPTX ビューワーのメインハンドル
 */
export class PptxViewer {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * 埋め込み画像のバイナリを返す
     */
    get_image(image_id: string): Uint8Array | undefined;
    /**
     * PPTX バイナリを読み込み、パースする
     */
    constructor(data: Uint8Array);
    /**
     * 指定スライドの描画コマンドを JSON 文字列で返す
     */
    render_slide(index: number, scale: number): string;
    /**
     * スライド数を返す
     */
    slide_count(): number;
    /**
     * スライド高さ (EMU)
     */
    slide_height(): number;
    /**
     * スライド幅 (EMU)
     */
    slide_width(): number;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_pptxviewer_free: (a: number, b: number) => void;
    readonly pptxviewer_new: (a: number, b: number) => [number, number, number];
    readonly pptxviewer_slide_count: (a: number) => number;
    readonly pptxviewer_slide_width: (a: number) => number;
    readonly pptxviewer_slide_height: (a: number) => number;
    readonly pptxviewer_render_slide: (a: number, b: number, c: number) => [number, number, number, number];
    readonly pptxviewer_get_image: (a: number, b: number, c: number) => [number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
