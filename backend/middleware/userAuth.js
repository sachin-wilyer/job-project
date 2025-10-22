import jwt from "jsonwebtoken";
// get the token and check the user
export const Authuser = async (req, res, next) => {
    // req token in the cookie
  const { token } = req.cookies;
  console.log(token)
  if (!token) {
    res.status(404).json({ message: "Not Authorized Login Again" });
  }
  try {
    const tokendecode = jwt.verify(token, process.env.JWT_SECRET);
    if (tokendecode.id) {
      req.body.userId = tokendecode.id;
    } else {
      res.status(402).json({ message: "login not Authorized" });
    }
    next();
  } catch (error) {
    res.status(500).json({sucess:false,message:error.message});
  }
};
