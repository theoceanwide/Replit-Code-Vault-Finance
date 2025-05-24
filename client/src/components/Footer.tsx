import { Link } from "wouter";
import { Vault, Shield, Lock, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-vault-text text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <Vault className="text-vault-blue text-2xl mr-2" size={28} />
              <span className="text-xl font-bold">Vault Finance</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              The premier commercial lending marketplace connecting borrowers and lenders 
              with sophisticated matching technology and secure transaction processing.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-vault-blue transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-vault-blue transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-vault-blue transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/how-it-works" className="text-gray-300 hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/for-borrowers" className="text-gray-300 hover:text-white transition-colors">
                  For Borrowers
                </Link>
              </li>
              <li>
                <Link href="/for-lenders" className="text-gray-300 hover:text-white transition-colors">
                  For Lenders
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm">
              © 2024 Vault Finance. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <div className="flex items-center text-sm text-gray-300">
                <Shield className="text-vault-success mr-2" size={16} />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Lock className="text-vault-success mr-2" size={16} />
                <span>256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
