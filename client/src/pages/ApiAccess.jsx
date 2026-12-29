
import { useState } from "react";

function ApiAccess() {
    const [mode, setMode] = useState("cors");
    const [target, setTarget] = useState(
        "http://localhost:5000/api/user"
    );

    const [result, setResult] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function sendRequest() {
        setLoading(true);
        setResult(null);
        setError("");

        try {
            const response = await fetch(target, { mode });

            if (response.type === "opaque") {
                setResult({
                    type: response.type,
                    status: response.status,
                    ok: response.ok,
                    body: "Not accessible"
                });

                return;
            }

            const data = await response.json();

            setResult({
                type: response.type,
                status: response.status,
                ok: response.ok,
                body: data
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    const isSameOrigin = new URL(target).origin === window.location.origin;

    return (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
                API Access Experiment
            </h2>

            <p className="mt-2 text-slate-600">
                Experiment with different Fetch API modes.
            </p>

            <div className="mt-4 rounded-lg bg-slate-100 p-4">
                <p className="text-sm text-slate-600">
                    Current origin
                </p>

                <p className="break-all font-mono font-semibold">
                    {window.location.origin}
                </p>
            </div>

            <div className="mt-6 space-y-4">

                <div>
                    <label
                        htmlFor="target"
                        className="mb-2 block text-sm font-medium"
                    >
                        Select API
                    </label>

                    <select
                        id="target"
                        value={target}
                        onChange={(event) =>
                            setTarget(event.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 p-3"
                    >
                        <option value="http://localhost:5000/api/user">
                            Server A - Port 5000
                        </option>

                        <option value="http://localhost:5001/api/user">
                            Server B - Port 5001
                        </option>
                    </select>
                </div>

                <div
                    className={`rounded-lg p-3 text-sm font-medium ${isSameOrigin
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                        }`}
                >
                    {isSameOrigin
                        ? "Same-Origin API"
                        : "Cross-Origin API"}
                </div>

                <div>
                    <label
                        htmlFor="mode"
                        className="mb-2 block text-sm font-medium"
                    >
                        Fetch Mode
                    </label>

                    <select
                        id="mode"
                        value={mode}
                        onChange={(event) =>
                            setMode(event.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 p-3"
                    >
                        <option value="cors">cors</option>

                        <option value="same-origin">
                            same-origin
                        </option>

                        <option value="no-cors">
                            no-cors
                        </option>
                    </select>
                </div>

                <button
                    onClick={sendRequest}
                    disabled={loading}
                    className="w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading
                        ? "Sending Request..."
                        : "Send Request"}
                </button>

            </div>

            {result && (
                <pre className="mt-6 overflow-auto rounded-lg bg-slate-900 p-4 text-sm text-green-400">
                    {JSON.stringify(result, null, 2)}
                </pre>
            )}

            {error && (
                <div className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </div>
            )}

            <div className="mt-6 border-t border-slate-200 pt-6">

                <h3 className="text-lg font-semibold">
                    Cross-Origin Image
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                    This image is loaded from Server B.
                </p>

                <img
                    src="http://localhost:5001/demo-image"
                    alt="Server B demonstration"
                    className="mt-4 max-w-full rounded-lg"
                />

            </div>

        </section>
    );
}

export default ApiAccess;
