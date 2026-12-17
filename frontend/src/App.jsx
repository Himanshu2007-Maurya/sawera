
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import ComponentsPreview from './pages/ComponentsPreview'
import Farmer from './pages/Farmer'
import CropResidue from './pages/CropResidue'
import Contractor from './pages/Contractor'
import Buyer from './pages/Buyer'
import FireDepartment from './pages/FireDepartment'
import Admin from './pages/Admin'
import FarmerProfile from './pages/FarmerProfile'

import PortalLayout from './layouts/PortalLayout'
import FarmerLands from './pages/FarmerLands'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Components Testing Page */}
        <Route
          path="/components-preview"
          element={<ComponentsPreview />}
        />

        {/* Common Layout for All Portals */}
        <Route element={<PortalLayout />}>
          <Route path="/farmer" element={<Farmer />} />
          <Route
  path="/farmer/profile"
  element={<FarmerProfile />}
/>
<Route
  path="/farmer/lands"
  element={<FarmerLands />}
/>

          <Route
            path="/farmer/crop-residue"
            element={<CropResidue />}
          />
          <Route path="/contractor" element={<Contractor />} />
          <Route path="/buyer" element={<Buyer />} />
          <Route path="/fire-department" element={<FireDepartment />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
