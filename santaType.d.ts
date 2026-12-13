interface Santa {
  id: string;
  name: string;
  wishlist: string[];
  beneficiaries: any[];
}

declare global {
  namespace Express {
    interface Request {
      santa?: Santa;
    }
    interface Response {
      sendError(status: number, message: string): this;
    }
  }
}

export {};
