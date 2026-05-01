import product from '../assets/lap.png';

function Card() {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
      <img src={product} alt="product" />
      <h3>Asus ROG Strix G16 G615LW Gaming – Ultra 9</h3>
      <pre>- Intel Core Ultra 9 275HX Processor <br />
        - 1TB PCIe 4.0 NVMe M.2 SSD <br />
        - 16GB DDR5-5600Mhz RAM <br />
        - 16″ FHD+ (1920 x 1200) 165Hz SRGB 100% Display <br />
        - 16GB GDDR7 NVIDIA GeForce RTX 5080 GPU <br />
        - Backlit Chiclet Keyboard 4-zone RGB With Copilot key <br />
        - Genuine Windows 11 Home 64Bit Pre-installed <br />
        - Microsoft Office Home 2024 + Microsoft 365 Basic</pre>
    </div>
  )
}

export default Card