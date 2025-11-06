import { Link } from "wouter";
import { DELAWARE_MUNICIPALITIES_LIST } from "@/data/allDelawareMunicipalities";

export default function Footer() {
  return (
    <footer className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="space-y-8 mb-8">
          {/* Company Description */}
          <div className="md:hidden">
            <p className="text-gray-600 text-sm leading-relaxed">
              New Jersey's premier golf cart dealership serving Bayville area at 385 Atlantic City Blvd, Bayville, NJ 08721 with quality carts and expert service.
            </p>
          </div>

          {/* Mobile: Navigation and Policies side by side (50% each) */}
          <div className="grid grid-cols-2 gap-4 md:hidden">
            {/* Navigation Links */}
            <div>
              <h4 className="text-gray-900 font-semibold text-sm mb-2">Navigation</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="https://bayvillegolfcarts.com/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/contact" className="text-gray-600 hover:text-gray-900 text-sm">Contact</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/evolution" className="text-gray-600 hover:text-gray-900 text-sm">Evolution Golf Carts</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/denago" className="text-gray-600 hover:text-gray-900 text-sm">Denago Golf Carts</Link></li>
              </ul>
            </div>

            {/* Main Policies */}
            <div>
              <h4 className="text-gray-900 font-semibold text-sm mb-2">Policies</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/policies/terms-conditions" className="text-gray-600 hover:text-gray-900 text-sm">Terms & Conditions</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/return-policy" className="text-gray-600 hover:text-gray-900 text-sm">Return Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/privacy" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/delivery-policy" className="text-gray-600 hover:text-gray-900 text-sm">Delivery Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/rental-policy" className="text-gray-600 hover:text-gray-900 text-sm">Rental Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/ethics-policy" className="text-gray-600 hover:text-gray-900 text-sm">Ethics Policy</Link></li>
              </ul>
            </div>
          </div>

          {/* Mobile: Contact Info */}
          <div className="md:hidden">
            <div className="space-y-2">
              <p className="text-gray-900 font-semibold text-sm">Phone: <a href="tel:1-844-844-6638" className="hover:text-blue-600">1-844-844-6638</a></p>
              <p className="text-gray-600 text-sm">Email: info@bayvillegolfcarts.com | bayvillegolfcarts@gmail.com</p>
              <p className="text-gray-600 text-sm">Address: 385 Atlantic City Blvd, Bayville, NJ 08721</p>
              <div className="text-gray-600 text-sm">
                <p>Mon-Fri: 9AM-5PM</p>
                <p>Sat: 9AM-5PM</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Desktop: 6 column layout for comprehensive policies */}
          <div className="hidden md:grid md:grid-cols-6 gap-6">
            {/* Company Description */}
            <div className="md:col-span-1">
              <p className="text-gray-600 text-sm leading-relaxed">
                New Jersey's premier golf cart dealership serving Bayville area at 385 Atlantic City Blvd, Bayville, NJ 08721 with quality carts and expert service.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">Navigation</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="https://bayvillegolfcarts.com/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/contact" className="text-gray-600 hover:text-gray-900 text-sm">Contact</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/evolution" className="text-gray-600 hover:text-gray-900 text-sm">Evolution</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/denago" className="text-gray-600 hover:text-gray-900 text-sm">Denago</Link></li>
              </ul>
            </div>

            {/* Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/policies/terms-conditions" className="text-gray-600 hover:text-gray-900 text-sm">Terms & Conditions</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/return-policy" className="text-gray-600 hover:text-gray-900 text-sm">Return Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/privacy" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Service Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">SERVICE POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/policies/delivery-policy" className="text-gray-600 hover:text-gray-900 text-sm">Delivery Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/rental-policy" className="text-gray-600 hover:text-gray-900 text-sm">Rental Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/storage-policy" className="text-gray-600 hover:text-gray-900 text-sm">Storage Policy</Link></li>
              </ul>
            </div>

            {/* Content Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">CONTENT POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="https://bayvillegolfcarts.com/policies/publishing-policy" className="text-gray-600 hover:text-gray-900 text-sm">Publishing Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/feedback-policy" className="text-gray-600 hover:text-gray-900 text-sm">Feedback Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/corrections-policy" className="text-gray-600 hover:text-gray-900 text-sm">Corrections Policy</Link></li>
              </ul>
            </div>

            {/* Work Policies & Contact */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">WORK POLICIES</h4>
              <ul className="space-y-2 mb-4">
                <li><Link href="https://bayvillegolfcarts.com/policies/diversity-policy" className="text-gray-600 hover:text-gray-900 text-sm">Diversity Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/ethics-policy" className="text-gray-600 hover:text-gray-900 text-sm">Ethics Policy</Link></li>
                <li><Link href="https://bayvillegolfcarts.com/policies/staffing-report" className="text-gray-600 hover:text-gray-900 text-sm">Staffing Report</Link></li>
              </ul>
              <div className="space-y-2">
                <p className="text-gray-900 font-semibold text-sm">Phone: <a href="tel:1-844-844-6638" className="hover:text-blue-600">1-844-844-6638</a></p>
                <p className="text-gray-600 text-sm">Email: info@bayvillegolfcarts.com | bayvillegolfcarts@gmail.com</p>
                <p className="text-gray-600 text-sm">Address: 385 Atlantic City Blvd, Bayville, NJ 08721</p>
                <div className="text-gray-600 text-sm">
                  <p>Mon-Fri: 9AM-5PM</p>
                  <p>Sat: 9AM-5PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Towns Served - Lackawanna County */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
            Bayville area Locations We Serve
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-center">
            {DELAWARE_MUNICIPALITIES_LIST.map((municipality, index) => (
              <Link 
                key={`${municipality.slug}-${index}`}
                href={municipality.url} 
                className="text-gray-600 text-sm hover:text-blue-600 transition-colors"
              >
                {municipality.name} Golf Carts
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-600 text-sm">
              © 2025 Bayville Golf Carts. All rights reserved. | 
              <Link href="https://bayvillegolfcarts.com/privacy-policy" className="hover:text-gray-900 ml-1">Privacy Policy</Link> | 
              <Link href="https://bayvillegolfcarts.com/terms-of-service" className="hover:text-gray-900 ml-1">Terms of Service</Link>
            </div>
            <div className="text-gray-600 text-sm">
              Bayville Golf Carts - Serving all Bayville area locations with premium golf carts and exceptional service.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}