export const calculateFraud = (data) => {
  let score = 0;

  if (data.amount > 50000) score += 30;
  if (data.location === "suspicious") score += 20;
  if (data.previousClaims > 3) score += 25;

  const probability = Math.min(score, 100);

  return {
    probability,
    isFraud: probability > 70
  };
};