export const sculptureShape = [1.32, .43, 192, 28, 2, 3];
export const sculptureFloat = .08;

// Fit a sphere around every rotation, using the narrower camera dimension.
// Perspective requires the tangent angle (sin), rather than a flat plane fit.
export function sculptureCameraDistance(radius, verticalFov, aspect) {
  const verticalHalfAngle = verticalFov * Math.PI / 360;
  const horizontalHalfAngle = Math.atan(Math.tan(verticalHalfAngle) * aspect);
  const limitingHalfAngle = Math.min(verticalHalfAngle, horizontalHalfAngle);
  return (radius + sculptureFloat) * 1.15 / Math.sin(limitingHalfAngle);
}
