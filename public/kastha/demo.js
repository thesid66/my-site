function publicHeader(config = {}) {
  return {
    megaOpen: false,
    aboutOpen: false,
    userOpen: false,
    searchOpen: false,
    advancedSearch: false,
    mobileOpen: false,
    mobileShopOpen: true,
    mobileAboutOpen: false,
    mobileAccountOpen: false,

    scrolled: false,
    ticking: false,

    compactPoint: config.compactPoint ?? 120,

    activeCategory: config.defaultCategoryId ?? null,
    categories: config.categories ?? [],

    get active() {
      return (
        this.categories.find((category) => category.id === this.activeCategory) ||
        this.categories[0] ||
        null
      )
    },

    init() {
      const y = this.getScrollY()

      this.scrolled = y > this.compactPoint

      this.scrollHandler = () => {
        if (this.ticking) {
          return
        }

        this.ticking = true

        window.requestAnimationFrame(() => {
          this.handleScroll()
          this.ticking = false
        })
      }

      window.addEventListener('scroll', this.scrollHandler, { passive: true })

      this.$watch('mobileOpen', (isOpen) => {
        document.body.classList.toggle('overflow-hidden', isOpen)
      })
    },

    destroy() {
      window.removeEventListener('scroll', this.scrollHandler)
      document.body.classList.remove('overflow-hidden')
    },

    getScrollY() {
      return Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0)
    },

    handleScroll() {
      const y = this.getScrollY()

      if (!this.scrolled && y > this.compactPoint) {
        this.scrolled = true
      } else if (this.scrolled && y < this.compactPoint / 2) {
        this.scrolled = false
      }
    },

    closeAll() {
      this.megaOpen = false
      this.aboutOpen = false
      this.userOpen = false
      this.searchOpen = false
      this.mobileOpen = false
    }
  }
}

document.addEventListener('keydown', (event) => {
  if (['Tab', 'Enter', ' ', 'Escape', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
    document.documentElement.dataset.ksKeyboard = ''
  }
}, { capture: true })

document.addEventListener('pointerdown', () => {
  delete document.documentElement.dataset.ksKeyboard
}, { capture: true })

const prefix=document.documentElement.lang==='pt'?'/kastha/pt/':'/kastha/';
function preview(){alert(prefix.includes('/pt/')?'Demonstração. Os dados não são enviados.':'Interface demo. No data is submitted.')}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.dataset.exit)location.assign(prefix);else if(e.target.dataset.shop)location.assign(prefix+'shop/')
 else preview()
},true)
document.addEventListener('alpine:init',()=>{
 Alpine.data('fluxInputViewable',()=>({open:false,toggle(){this.open=!this.open}}))
 Alpine.data('publicHeader',publicHeader)
 Alpine.store('cart',{open:false,loading:false,error:null,message:null,toast:null,pulse:false,
 items:[{id:1,quantity:1,unit_price_formatted:'€2.75',line_total_formatted:'€2.75',product:{name:'Everest Garam Masala 100g',brand:'Everest',size:'100g',stock_quantity:140,url:prefix+'product/everest-garam-masala-100g/',image_url:'/kastha/storage/products/product-placeholder.svg'}}],
 totalQuantity:1,subtotalFormatted:'€2.75',validate(){return true},add(){location.assign(prefix+'cart/')},update:preview,remove:preview,clear:preview})
})

const demoNavigation = document.createElement('script')
demoNavigation.src = '/kastha/preview.js'
document.head.append(demoNavigation)
