
import { useEffect, useRef, useState } from "react";

function DomAccess() {
    const sameFrameRef = useRef(null);
    const crossFrameRef = useRef(null);

    const [result, setResult] = useState("");
    const [error, setError] = useState("");
    const [receivedMessage, setReceivedMessage] = useState(null);

    function readFrame(frameRef) {
        setResult("");
        setError("");

        try {
            const iframe = frameRef.current;
            const frameDocument = iframe.contentWindow.document;
            const title = frameDocument.getElementById("title");

            setResult(title.textContent);

        } catch (err) {
            setError(err.message);
        }
    }

    function modifyFrame(frameRef) {
        setResult("");
        setError("");

        try {
            const iframe = frameRef.current;
            const frameDocument = iframe.contentWindow.document;
            frameDocument.getElementById("message").textContent = "Modified by React parent";

            setResult("Iframe modified successfully");

        } catch (err) {
            setError(err.message);
        }
    }


    useEffect(() => {

        function handleMessage(event) {

            const isSameFrame = event.origin === "http://localhost:5000" && event.source === sameFrameRef.current?.contentWindow;
            const isCrossFrame = event.origin === "http://localhost:5001" && event.source === crossFrameRef.current?.contentWindow;

            if (!isSameFrame && !isCrossFrame) return;
            if (event.data?.type !== "FRAME_MESSAGE" || typeof event.data?.message !== "string") return;

            setReceivedMessage({
                origin: event.origin,
                message: event.data.message
            });
        }

        window.addEventListener("message", handleMessage);

        return () => {
            window.removeEventListener("message", handleMessage);
        };

    }, []);


    return (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-2xl font-bold">
                DOM Access Experiment
            </h2>

            <p className="mt-2 text-slate-600">
                Compare same-origin and cross-origin
                iframe access.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                <div className="rounded-lg border border-green-300 bg-green-50 p-4">

                    <h3 className="font-semibold text-green-700">
                        Same-Origin iframe
                    </h3>

                    <p className="mt-1 text-xs text-slate-600">
                        http://localhost:5000/frame
                    </p>

                    <iframe
                        ref={sameFrameRef}
                        src="http://localhost:5000/frame"
                        title="Same Origin Frame"
                        className="mt-4 h-56 w-full rounded-lg border bg-white"
                    />

                    <div className="mt-4 flex flex-wrap gap-2">

                        <button
                            onClick={() => readFrame(sameFrameRef)}
                            className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
                        >
                            Read DOM
                        </button>

                        <button
                            onClick={() => modifyFrame(sameFrameRef)}
                            className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                        >
                            Modify DOM
                        </button>

                    </div>

                </div>

                <div className="rounded-lg border border-red-300 bg-red-50 p-4">

                    <h3 className="font-semibold text-red-700">
                        Cross-Origin iframe
                    </h3>

                    <p className="mt-1 text-xs text-slate-600">
                        http://localhost:5001/frame
                    </p>

                    <iframe
                        ref={crossFrameRef}
                        src="http://localhost:5001/frame"
                        title="Cross Origin Frame"
                        className="mt-4 h-56 w-full rounded-lg border bg-white"
                    />

                    <div className="mt-4 flex flex-wrap gap-2">

                        <button
                            onClick={() => readFrame(crossFrameRef)}
                            className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
                        >
                            Read DOM
                        </button>

                        <button
                            onClick={() => modifyFrame(crossFrameRef)}
                            className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                        >
                            Modify DOM
                        </button>

                    </div>

                </div>

            </div>

            {result && (
                <div className="mt-6 break-words rounded-lg bg-green-100 p-4 text-green-700">
                    {result}
                </div>
            )}

            {receivedMessage && (
                <div className="mt-6 rounded-lg border border-purple-200 bg-purple-50 p-4">

                    <h3 className="font-semibold text-purple-700">
                        Message Received
                    </h3>

                    <p className="mt-2 break-all text-sm">
                        Origin: {receivedMessage.origin}
                    </p>

                    <p className="mt-1 text-sm">
                        Message: {receivedMessage.message}
                    </p>

                </div>
            )}

            {error && (
                <div className="mt-6 break-words rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </div>
            )}

        </section>
    );
}

export default DomAccess;
