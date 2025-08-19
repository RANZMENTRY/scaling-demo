// Endpoint API /api/resource
// Simulasi proses berat
export default function handler(req, res) {
  let sum = 0;
  for (let i = 0; i < 1e7; i++) { // Loop biar agak berat
    sum += i;
  }
  res.status(200).json({
    message: "Resource heavy process done",
    sum,
    time: new Date().toISOString()
  });
}