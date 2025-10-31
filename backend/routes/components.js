import express from 'express';
import Component from '../models/Component.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let component = await Component.findOne();
    
    if (!component) {
      component = new Component({
        header: { title: 'My Awesome Dashboard', imageUrl: '' },
        navbar: {
          links: [
            { label: 'Home', url: '#home' },
            { label: 'About', url: '#about' },
            { label: 'Contact', url: '#contact' }
          ]
        },
        footer: {
          email: 'contact@example.com',
          phone: '+1 234 567 8900',
          address: '123 Business Ave, Tech City'
        }
      });
      await component.save();
    }
    
    res.json(component);
  } catch (error) {
    console.error('Error fetching components:', error);
    res.status(500).json({ message: 'Error fetching data', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { header, navbar, footer } = req.body;
    
    let component = await Component.findOne();
    
    if (component) {
      component.header = header;
      component.navbar = navbar;
      component.footer = footer;
      await component.save();
    } else {
      component = new Component({ header, navbar, footer });
      await component.save();
    }
    
    res.json({ message: 'Data saved successfully', component });
  } catch (error) {
    console.error('Error saving components:', error);
    res.status(500).json({ message: 'Error saving data', error: error.message });
  }
});

export default router;