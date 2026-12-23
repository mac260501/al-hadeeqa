const LogoImg = ({ size = 44 }) => (
  <img
    src="/logo.jpeg"
    alt="Al Hadeeqa"
    style={{ height: size, width: "auto", display: "block", objectFit: "contain" }}
  />
);

export default LogoImg;
