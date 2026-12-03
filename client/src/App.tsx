import { useEffect, useState } from "react";
import axios from "axios";

type Toast = {
  message: string;
  type: "success" | "error";
};

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const showToast = (message: string, type: Toast["type"]) => {
    setToast({ message, type });
  };

  const handleShorten = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setShortUrl("");
    setToast(null);

    try {
      const response = await axios.post("http://localhost:5000/api/url", {
        originalUrl,
      });

      setShortUrl(response.data.shortUrl);
      showToast("Link is ready.", "success");
    } catch (err) {
      showToast(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Couldn't shorten that link. Please try again."
          : "Something went wrong. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      showToast("Copied to clipboard.", "success");
    } catch {
      showToast("Couldn't copy automatically. Select the link to copy it.", "error");
    }
  };

  return (
    <main className="page-shell min-h-screen px-5 py-7 text-slate-800 sm:px-8 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl flex-col">
        <header className="flex items-center justify-between border-b border-slate-300/80 pb-5">
          <a href="/" className="wordmark" aria-label="Link shortener home">
            <span className="wordmark-symbol" aria-hidden="true">l.</span>
            <span>little link</span>
          </a>
          <span className="text-xs text-slate-500">A tiny tool for long URLs</span>
        </header>

        <section className="my-auto grid gap-9 py-14 sm:gap-11">
          <div className="intro-copy">
            <p className="mb-3 text-sm font-medium tracking-wide text-accent">LINK SHORTENER</p>
            <h1 className="max-w-xl font-serif text-5xl leading-[1.08] tracking-[-0.04em] text-slate-900 sm:text-6xl">
              Make that link
              <br className="hidden sm:block" /> a little shorter.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
              Paste a long URL below and get a shorter one to share.
            </p>
          </div>

          <div className="shortener-panel">
            <form onSubmit={handleShorten}>
              <label htmlFor="long-url" className="mb-2 block text-sm font-medium text-slate-700">
                Your long URL
              </label>
              <div className="input-row">
                <input
                  id="long-url"
                  type="url"
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  placeholder="https://example.com/a/very/long/address"
                  required
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="shorten-button m-1.5 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-65 sm:px-5"
                >
                  {loading ? (
                    <>
                      <span className="loading-spinner" />
                      Working
                    </>
                  ) : (
                    <>
                      Shorten
                      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">Make sure it starts with http:// or https://</p>
            </form>

            {shortUrl && (
              <div className="result-panel mt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="mb-1 text-xs font-medium text-slate-500">YOUR SHORT LINK</p>
                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-sm font-medium text-indigo-700 underline decoration-indigo-700/30 underline-offset-4 transition-colors hover:text-indigo-950"
                    >
                      {shortUrl}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="copy-button inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-md border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-white sm:self-auto"
                    aria-label="Copy shortened URL"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8a1.3 1.3 0 0 0-1.3 1.3v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    Copy link
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <footer className="flex items-center justify-between border-t border-slate-300/80 pt-4 text-xs text-slate-500">
          <span>Keep it short.</span>
          <span>© {new Date().getFullYear()} little link</span>
        </footer>
      </div>

      {toast && (
        <div
          key={`${toast.type}-${toast.message}`}
          role={toast.type === "error" ? "alert" : "status"}
          aria-live={toast.type === "error" ? "assertive" : "polite"}
          className={`toast-message ${toast.type === "error" ? "toast-error" : "toast-success"}`}
        >
          <span className="toast-icon" aria-hidden="true">
            {toast.type === "success" ? (
              <svg viewBox="0 0 20 20" fill="none">
                <path d="m5 10 3.2 3.2L15 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none">
                <path d="M10 6v4m0 3h.01M17.3 10a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 0 1 14.6 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </span>
          <span>{toast.message}</span>
          <button type="button" className="toast-close" onClick={() => setToast(null)} aria-label="Dismiss notification">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </main>
  );
}

export default App;
