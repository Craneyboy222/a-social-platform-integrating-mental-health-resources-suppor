import { NextApiRequest, NextApiResponse } from 'next';
import { verifyAdminToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const isAdmin = verifyAdminToken(req);
    if (!isAdmin) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    res.status(501).json({ message: 'Admin functionality not implemented' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}