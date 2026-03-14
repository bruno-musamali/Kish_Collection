const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="container-custom grid gap-8 py-12 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold">Kish Collection</h3>
          <p className="mt-3 text-sm text-slate-600">
            Modern fashion essentials with premium style, comfort, and elegance.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Shop</h4>
          <p className="mt-3 text-sm text-slate-600">Dresses, jackets, accessories, and more.</p>
        </div>
        <div>
          <h4 className="font-semibold">Support</h4>
          <p className="mt-3 text-sm text-slate-600">Email: support@kishcollection.com</p>
        </div>
        <div>
          <h4 className="font-semibold">Newsletter</h4>
          <p className="mt-3 text-sm text-slate-600">Subscribe for new arrivals and offers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;