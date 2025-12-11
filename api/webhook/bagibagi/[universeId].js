import store from "../../../lib/donationStore";

export default function handler(req, res) {
  const { universeId } = req.query;
  const b = req.body || {};

  store.pushDonation({
    universeId,
    donorName: b.donor || "Anon",
    amount: b.amount || 0,
    message: b.text || "",
    source: "bagibagi"
  });

  res.status(200).json({ ok: true });
}
