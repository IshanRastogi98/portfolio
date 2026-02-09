import { useEffect, useState } from "react";

export function usePointerType() {
    const [pointer, setPointer] = useState({
        isTouch: false,
        isFine: false,
        canHover: false,
    });

    useEffect(() => {
        const coarse = window.matchMedia("(pointer: coarse)");
        const fine = window.matchMedia("(pointer: fine)");
        const hover = window.matchMedia("(hover: hover)");

        const update = () => {
            setPointer({
                isTouch: coarse.matches,
                isFine: fine.matches,
                canHover: hover.matches,
            });
        };

        update();

        coarse.addEventListener("change", update);
        fine.addEventListener("change", update);
        hover.addEventListener("change", update);

        return () => {
            coarse.removeEventListener("change", update);
            fine.removeEventListener("change", update);
            hover.removeEventListener("change", update);
        };
    }, []);

    return pointer;
}
