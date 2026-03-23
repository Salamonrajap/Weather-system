export const isDayTime = (sunrise, sunset) => {

  const currentTime = Date.now() / 1000

  return currentTime > sunrise && currentTime < sunset

}