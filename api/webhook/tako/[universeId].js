import store from "../../../lib/donationStore";

export default function handler(req, res) {
  const { universeId } = req.query;
  const b = req.body || {};

  store.pushDonation({
    universeId,
    donorName: b.username || "Anon",
    amount: b.amount || 0,
    message: b.comment || "",
    source: "tako"
  });

  res.status(200).json({ ok: true });
}
