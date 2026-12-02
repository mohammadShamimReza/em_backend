import jwt from 'jsonwebtoken';

const generate_token = async (
  payload: { id: string; role: string },
  secret: string,
  expiresIN: string,
) => {
  const token = await jwt.sign(payload, secret, {
    expiresIn: expiresIN === 'sort' ? '15h' : '7d',
  });
  return token;
};

export default generate_token;
