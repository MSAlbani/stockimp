import { useNavigate, useNavigation } from "react-router-dom"

export default function RouteProteger({ children }) {
    const typeCompte = localStorage.getItem('roleUtilisateur') ?? null
    const naviguer = useNavigate()
    // const vendeur = ['vente']
    // const magasinier = ['fournisseur', 'approvisionnement', 'produit', 'categorie']

    if (localStorage.getItem('token')) {
        return children
    } else {
        naviguer("/")
    }
}