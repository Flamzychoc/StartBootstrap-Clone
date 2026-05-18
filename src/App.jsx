import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import RootLayer from './Layouts/RootLayer'
import Home from './Pages/Home'
import Themes from './Pages/Themes/Themes'
import Templates from './Pages/Templates/Templates'
import ProThemes from './Pages/Themes/ProThemes'
import AdminLayout from './Pages/Themes/AdminLayout'
import LandingLayout from './Pages/Themes/LandingLayout'
import BusinessThemes from './Pages/Themes/BusinessThemes'
import PortfolioLayout from './Pages/Themes/PortfolioLayout'
import BlogLayout from './Pages/Themes/BlogLayout'
import GeneralLayout from './Pages/Templates/GeneralLayout'
import NavigationLayout from './Pages/Templates/NavigationLayout'
import EcommerceLayout from './Pages/Templates/EcommerceLayout'
import BundleLayout from './Pages/Templates/BundlesLayout'
import ProHtmlBundle from './Pages/bundles/ProHtmlBundle'
import ProAngularBundle from './Pages/bundles/ProAngularBundle'
import Snippets from './Pages/Resources/Snippets'
import KnowledgeBase from './Pages/Resources/KnowledgeBase'
import BootstrapResources from './Pages/Resources/BootstrapResources'
import Guides from './Pages/Resources/Guides'
import SBAngularInspector from './Pages/Resources/SBAngularInspector'
import FormBuilder from './Pages/Resources/FormBuilder'
import Login from './Pages/Login.jsx'
import Blog from './Pages/Blog.jsx'
import ContactForms from './Pages/ContactForms.jsx'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
      <Route path='/' element={<RootLayer />}>
        <Route index element={<Home />} />
        <Route path='themes'>
          <Route index element={<Themes />} />
          <Route path='admin-dashboard' element={<AdminLayout />} />
          <Route path='landing-pages' element={<LandingLayout />} />
          <Route path='business-corporate' element={<BusinessThemes />} />
          <Route path='portfolio-resume' element={<PortfolioLayout />} />
          <Route path='blog-news' element={<BlogLayout />} />
        </Route>
        <Route path='shop' element={<ProThemes />} />
        <Route path='templates'>
          <Route index element={<Templates />} />
          <Route path='admin-dashboard' element={<AdminLayout />} />
          <Route path='landing-pages' element={<LandingLayout />} />
          <Route path='blog-news' element={<BlogLayout />} />
          <Route path='general' element={<GeneralLayout />} />
          <Route path='navigation' element={<NavigationLayout />} />
          <Route path='ecommerce' element={<EcommerceLayout />} />
        </Route>
        <Route path='bundle'>
          <Route path='pro-html-bundle' element={<ProHtmlBundle />} />
          <Route path='pro-angular-bundle' element={<ProAngularBundle />} />
        </Route>
          <Route path='admin-dashboard' element={<AdminLayout />} />
          <Route path='landing-pages' element={<LandingLayout />} />
          <Route path='business-corporate' element={<BusinessThemes />} />
          <Route path='portfolio-resume' element={<PortfolioLayout />} />
          <Route path='blog-news' element={<BlogLayout />} />
          <Route path='bundles' element={<BundleLayout />} />
          <Route path='snippets' element={<Snippets />} />
          <Route path='knowledge-base' element={<KnowledgeBase />} />
          <Route path='bootstrap-resources' element={<BootstrapResources />} />
          <Route path='guides' element={<Guides />} />
          <Route path='sb-angular-inspector' element={<SBAngularInspector />} />
          <Route path='sb-form-builder' element={<FormBuilder />} />
          <Route path='blog' element={<Blog />} />
          <Route path='solution/contact-forms' element={<ContactForms />} />
          
      </Route>
        <Route path='login' element={<Login />} />
      </>
    )
  )

  return <RouterProvider router={router} />
}

export default App
