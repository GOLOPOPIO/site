import { Wave } from "./components/Wave";
import { ConcentricWaves } from "./components/ConcentricWaves";

export default function App() {
  return (
    <main className="h-screen bg-[#FFAA00] flex items-center justify-center">
      {/* <div className="flex h-screen items-center justify-center bg-slate-950">
        <ConcentricWaves count={4} duration={3} size={80} color="#38bdf8">
          <button className="h-12 w-12 rounded-full bg-sky-500 text-white shadow-lg">
            Play
          </button>
        </ConcentricWaves>
      </div> */}

      <Wave

        viewBox="38 15 541 110"
        colors={["#D700FF", "#00C3FF", "#8CFF00", "#FF0800", "#0007FF", "#00FF59"]}
      >
        <path d="M 38 15 L 68 15 L 78 96 L 116 15 L 146 15 L 87 125 L 55 125 Z" />

        <path d="M 162 15 L 190 15 L 173 102 L 226 102 L 222 125 L 141 125 Z" />

        <path
          clipRule="evenodd"
          d="M 288 15 L 320 15 L 341 125 L 312 125 L 308 101 L 266 101 L 253 125 L 224 125 Z M 298 43 L 277 80 L 304 80 Z"
        />

        <path
          clipRule="evenodd"
          d="M 374 15 L 424 15 C 456 15, 470 36, 464 70 C 458 104, 434 125, 402 125 L 353 125 Z M 397 38 L 385 102 L 405 102 C 423 102, 433 90, 436 70 C 439 50, 432 38, 414 38 Z"
        />

        <path
          clipRule="evenodd"
          d="M 526 15 L 558 15 L 579 125 L 550 125 L 546 101 L 504 101 L 491 125 L 462 125 Z M 536 43 L 515 80 L 542 80 Z"
        />
      </Wave>
    </main >
  );
}

