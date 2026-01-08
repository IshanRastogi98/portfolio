export const canUseTilt = () => {
  if (typeof window === "undefined") return false;

  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};


export const handleBoxTilt = (e, boxRef, maxAngle = 4, inverted = -1) => {
  if (!boxRef.current) return;

  const card = boxRef.current;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const percentX = (x / rect.width) * 2 - 1;
  const percentY = (y / rect.height) * 2 - 1;

  const rotAngleX = percentY * maxAngle * inverted;
  const rotAngleY = -percentX * maxAngle * inverted;

  card.style.transition = "transform 0.1s ease-out";
  card.style.transform = ` perspective(1000px) rotateX(${rotAngleX}deg) rotateY(${rotAngleY}deg) scale(1.05)`;
};

export const resetTilt = (boxRef) => {
  if (!boxRef.current) return;

  const card = boxRef.current;
  card.style.transition = "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";
  card.style.transform = ` perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
};



export const handleBoxParallaxTilt = (
  e,
  boxRef,
  depthFactor = 1,
  maxAngle = 3
) => {
  if (!boxRef.current) return;

  const card = boxRef.current;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const percentX = (x / rect.width) * 2 - 1;
  const percentY = (y / rect.height) * 2 - 1;

  // 🎯 Calm rotation
  const rotX = -percentY * maxAngle;
  const rotY = percentX * maxAngle;

  // 🔒 Base card motion (very subtle)
  card.style.transition = "transform 0.08s ease-out";
  card.style.transform = `
    perspective(1400px)
    rotateX(${rotX}deg)
    rotateY(${rotY}deg)
    scale(1.015)
  `;

  // 🌊 Ultra-subtle parallax
  const layers = card.querySelectorAll("[data-depth]");
  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth) || 0;

    // 🔑 clamp parallax to human tolerance
    const moveX = percentX * depth * 0.6 * depthFactor;
    const moveY = percentY * depth * 0.6 * depthFactor;

    layer.style.transition = "transform 0.08s ease-out";
    layer.style.transform = `
      translateX(${moveX}px)
      translateY(${moveY}px)
      translateZ(${depth * 4}px)
    `;
  });
};

export const resetParallaxTilt = (boxRef) => {
  if (!boxRef.current) return;

  const card = boxRef.current;

  // 🧘 Smooth settle (no bounce)
  card.style.transition = "transform 0.25s ease-out";
  card.style.transform =
    "perspective(1400px) rotateX(0deg) rotateY(0deg) scale(1)";

  const layers = card.querySelectorAll("[data-depth]");
  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth) || 0;
    layer.style.transition = "transform 0.25s ease-out";
    layer.style.transform = `
      translateX(0px)
      translateY(0px)
      translateZ(${depth * 4}px)
    `;
  });
};



export const handleMobilePressIn = (boxRef) => {
  if (!boxRef.current) return;

  const card = boxRef.current;

  card.style.transition = "transform 0.12s ease-out";
  card.style.transform = `
    perspective(1400px)
    scale(0.985)
    translateY(2px)
  `;
};

export const handleMobilePressOut = (boxRef) => {
  if (!boxRef.current) return;

  const card = boxRef.current;

  card.style.transition = "transform 0.18s ease-out";
  card.style.transform = `
    perspective(1400px)
    scale(1)
    translateY(0px)
  `;
};




