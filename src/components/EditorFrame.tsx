import { useEffect, useRef } from "react";
import {
    registerIframe,
    unregisterIframe,
} from "../iframe/iframeRegistry";

type EditorFrameProps = {
    title: string;
    editorId: string;
};

export default function EditorFrame({
    title,
    editorId,
}: EditorFrameProps) {
    const iframeRef =
        useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        const iframe = iframeRef.current;

        const handleLoad = () => {
            if (iframe?.contentWindow) {
                registerIframe(
                    editorId,
                    iframe.contentWindow
                );
            }
        };

        iframe?.addEventListener(
            "load",
            handleLoad
        );

        return () => {
            iframe?.removeEventListener(
                "load",
                handleLoad
            );

            unregisterIframe(editorId);
        };
    }, [editorId]);

    return (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="border-b border-zinc-800 px-4 py-3">
                <h3 className="font-medium text-white">
                    {title}
                </h3>
            </div>

            <iframe
                ref={iframeRef}
                src={`/editor.html?editorId=${editorId}`}
                title={title}
                className="h-[500px] w-full bg-white"
            />
        </div>
    );
}