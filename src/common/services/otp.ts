export function generateOtp(length) {
    const otp=Math.floor(
    Math.pow(10, length - 1) + Math.random() * 9 * Math.pow(10, length - 1)
  );
  return otp.toString()
}
