import React, { useState } from 'react'

const OriginChecker = () => {
    const [firstUrl, setFirstUrl] = useState("http://localhost:5000/home");
    const [secondUrl, setSecondUrl] = useState("http://localhost:5001/profile");

    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const compareOrigins = (e) => {
        e.preventDefault();

        setError("");
        setResult(null);

        try {
            const url1 = new URL(firstUrl);
            const url2 = new URL(secondUrl);

            const allowedProtocols = ["http:", "https"];

            if (!allowedProtocols.includes(url1.protocol) || !allowedProtocols.includes(url2.protocol)) {
                throw new Error("Use HTTP or HTTPS URLs only");
            }

            setResult({
                firstOrigin: url1.origin,
                secondOrigin: url2.origin,
                sameProtocol: url1.protocol === url2.protocol,
                sameHostname: url1.hostname === url2.hostname,
                samePort: url1.port === url2.port,
                sameOrigin: url1.origin === url2.origin
            })

        } catch (err) {
            console.log(err.message);
        }
    }

    return (
        <section className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
            <h2>Origin Checker</h2>
            <p className='mt-2 text-slate-500'>
                Compare two URLs to determine whether they belong to the same origin.
            </p>
            <form onSubmit={compareOrigins} className='mt-6 space-y-4'>
                <div>
                    <label htmlFor="firstUrl" className='mb-2 block text-sm font-medium'>
                        First URL
                    </label>
                    <input
                        id="firstUrl"
                        type="text"
                        value={firstUrl}
                        onChange={(e) => setFirstUrl(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="secondUrl" className='mb-2 block text-sm font-medium'>
                        Second URL
                    </label>
                    <input
                        id="secondUrl"
                        type="text"
                        value={secondUrl}
                        onChange={(e) => setSecondUrl(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type='submit'
                    className='w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700'
                >
                    Compare Origins
                </button>
            </form>

            {result && (
                <div className='mt-6 space-y-3'>
                    <div
                        className={`rounded-lg p-4 font-semibold ${result.sameOrigin
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                            }`}
                    >
                        {result.sameOrigin
                            ? "Same Origin"
                            : "Cross Origin"}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        <div className="rounded-lg bg-slate-100 p-4">
                            <p className="text-sm text-slate-600">
                                Protocol
                            </p>
                            <p className="mt-1 font-semibold">
                                {result.sameProtocol
                                    ? "Match"
                                    : "Different"}
                            </p>
                        </div>

                        <div className="rounded-lg bg-slate-100 p-4">
                            <p className="text-sm text-slate-600">
                                Hostname
                            </p>
                            <p className="mt-1 font-semibold">
                                {result.sameHostname
                                    ? "Match"
                                    : "Different"}
                            </p>
                        </div>

                        <div className="rounded-lg bg-slate-100 p-4">
                            <p className="text-sm text-slate-600">
                                Port
                            </p>
                            <p className="mt-1 font-semibold">
                                {result.samePort
                                    ? "Match"
                                    : "Different"}
                            </p>
                        </div>

                    </div>

                    <pre className="overflow-auto rounded-lg bg-slate-900 p-4 text-sm text-green-400">
                        {JSON.stringify(result, null, 2)}
                    </pre>

                </div>
            )}

            {error && (
                <p className="mt-4 rounded-lg bg-red-100 p-3 text-red-700">
                    {error}
                </p>
            )}

        </section>
    )
}

export default OriginChecker
