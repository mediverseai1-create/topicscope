"use client";
export default function Error({ reset }: { reset: () => void }) { return <div><p>This screen could not load.</p><button className="btn btn-light mt-4" onClick={reset}>Try again</button></div>; }
