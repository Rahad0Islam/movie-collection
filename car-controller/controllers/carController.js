// Simple in-memory store (resets on server restart)
const cars = Object.create(null);

/**
 * GET /car/:id
 * Returns a car by ID, or 404 if not found.
 */
function getCar(req, res) {
  const { id } = req.params;
  const car = cars[id];
  if (!car) {
    return res.status(404).json({ message: `No car found with id ${id}` });
  }
  return res.status(200).json(car);
}

/**
 * PUT /car/:id
 * Creates or updates a car. Requires: make, model, owner in JSON body.
 * 201 Created on first create, 200 OK on update.
 */
function putCar(req, res) {
  const { id } = req.params;
  const { make, model, owner } = req.body || {};

  if (!make || !model || !owner) {
    return res.status(400).json({ message: 'Fields required: make, model, owner' });
  }

  const exists = !!cars[id];
  cars[id] = { id, make, model, owner };

  return res.status(exists ? 200 : 201).json({
    message: exists ? 'updated' : 'created',
    car: cars[id],
  });
}

module.exports = { getCar, putCar, _store: cars };
