export interface SaleItem {
  id: string;
  designation: string;
  quantity: number;
  unitPrice: number;
  total: number;
  profit: number;
  date: string;
  invoiceNumber: string;
  client: string;
}

export interface DashboardStats {
  revenue: number;
  profit: number;
  discount: number;
  remiseF: number;
  charges: number;
  netProfit: number;
}

export type Language = 'fr' | 'ar';

export interface SpecialPrice {
  id: string;
  name: string;
  price: string;
}

export interface Variant {
  id:string;
  libelle: string; // VARIANTE / LOT
  qte: string; // QUANTITE
  prixAchat: string; // PRIX D'ACHAT
  prixVente: string; // PRIX DE VENTE
  peremption: string; // DATE DE PEREMPTION
  ecart?: string;
  reference?: string;
  codebarrelot?: string;
  specialPrices?: SpecialPrice[];
  image?: string | null;
}

export interface POSProduct {
  id: string;
  reference: string;
  designation: string;
  quantity: number;
  prixAchat: number;
  spec1: string;
  spec2: string;
  spec3: string;
  prixGros: number;
}

export interface CartItem {
  id: string;
  lot: string;
  quantity: number;
  unite: string;
  colis: number;
  reference: string;
  designation: string;
  prixVente: number;
  total: number;
  qteParColis: number;
  prixVenteColis: number;
}

export interface SavedSale {
  id: string;
  invoiceNumber: string;
  items: CartItem[];
  total: number;
  remise: number;
  versement: number;
  rendu: number;
  reste: number;
  date: Date;
  client: string;
}

export interface PurchaseInvoice {
  id: string;
  invoiceNumber: string;
  supplier: string;
  date: string;
  totalAmount: number;
  status: 'Payée' | 'Partiellement Payée' | 'Non Payée';
}

export interface StockAdjustment {
    id: string;
    date: string;
    productRef: string;
    productName: string;
    oldQty: number;
    newQty: number;
    reason: string;
    user: string;
}

export interface Charge {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
}

export interface CaisseEntry {
  id: string;
  date: string;
  type: 'Entrée' | 'Sortie';
  description: string;
  amount: number;
  user: string;
}

export interface Client {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  balance: number;
}

export interface Fournisseur {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  balance: number;
}

export interface Employe {
  id: string;
  code: string;
  name: string;
  position: string;
  salary: number;
  startDate: string;
}

export interface Chauffeur {
  id: string;
  code: string;
  name: string;
  phone: string;
  status: 'Actif' | 'Inactif';
}

export interface Camion {
  id: string;
  matricule: string;
  modele: string;
  capacite: string;
  status: 'Disponible' | 'En tournée' | 'En maintenance';
}

export interface Tournee {
  id: string;
  chauffeurId: string;
  camionId: string;
  date: string;
  status: 'Prévue' | 'En cours' | 'Terminée' | 'Annulée';
}

export interface RetourAchat {
    id: string;
    numero: string;
    date: string;
    fournisseur: string;
    montant: number;
    statut: 'Brouillon' | 'Validé';
}

export interface RetourVente {
    id: string;
    numero: string;
    date: string;
    client: string;
    montant: number;
    statut: 'Brouillon' | 'Validé';
}

export interface Inventaire {
    id: string;
    date: string;
    responsable: string;
    ecart: number;
    statut: 'En cours' | 'Validé';
}

export interface Compte {
    id: string;
    code: string;
    libelle: string;
    type: 'Actif' | 'Passif' | 'Charge' | 'Produit';
    solde: number;
}

export interface Objectif {
    id: string;
    titre: string;
    periode: string;
    cible: number;
    actuel: number;
}

export interface Magasin {
    id: string;
    code: string;
    nom: string;
    adresse: string;
    responsable: string;
}
