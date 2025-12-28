export const handleBoxTilt = (e, boxRef, maxAngle = 4, inverted = -1) => {
  const card = boxRef.current;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const percentX = (x / rect.width) * 2 - 1;
  const percentY = (y / rect.height) * 2 - 1;

  const rotAngleX = percentY * maxAngle * inverted;
  const rotAngleY = -percentX * maxAngle * inverted;

  card.style.transform = ` perspective(1000px) rotateX(${rotAngleX}deg) rotateY(${rotAngleY}deg) scale(1.05)`;
};

export const resetTilt = (boxRef) => {
  const card = boxRef.current;
  card.style.transform = ` perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
};
