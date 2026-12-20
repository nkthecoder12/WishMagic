import { segments, wheelAngle } from "../../lib/magic";
import {
  Sun,
  Heart,
  Leaf,
  Compass,
  Moon,
  Star,
  KeyRound,
  Sparkles,
} from "lucide-react";
const symbols = [Star, Sun, Heart, KeyRound, Compass, Leaf, Moon, Sparkles];
export default function Wheel({
  index = -1,
  small = false,
}: {
  index?: number;
  small?: boolean;
}) {
  return (
    <div className={"destiny " + (small ? "mini" : "")} aria-hidden="true">
      <div
        className="disc"
        data-index={index}
        style={{
          transform:
            "rotate(" + (index === -1 ? 0 : wheelAngle(index % 8)) + "deg)",
        }}
      >
        {segments.map((label, i) => {
          const Icon = symbols[i];
          return (
            <div
              className="slice"
              key={label}
              style={{ transform: "rotate(" + i * 45 + "deg)" }}
            >
              <Icon />
              {!small && <span>{label}</span>}
            </div>
          );
        })}
      </div>
      <div className="hub">✦</div>
      <i />
    </div>
  );
}
