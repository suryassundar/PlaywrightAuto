export class home{
    TitleLoc 
    RegisterLoc
    LoginLoc
    CartLoc
    WishlistLoc
    constructor(page)
    {
         this.TitleLoc = page.locator('img[alt="Tricentis Demo Web Shop"]')
         this.RegisterLoc = page.getByRole('link', { name: 'Register' })
         this.LoginLoc = page.getByRole('link', { name: 'Log in' })
         this.CartLoc = page.getByRole('link', {name: 'Shopping cart'})
         this.WishlistLoc = page.getByRole('link',{name: 'Wishlist'})
        }
}