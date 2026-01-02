-- Insert sample products
INSERT INTO products (name, category, price, description, image_url) VALUES
('Laptop Pro 15', 'Electronics', 1299.99, 'High-performance laptop for professionals', '/placeholder.svg?height=300&width=400'),
('Laptop Air 13', 'Electronics', 899.99, 'Lightweight and portable laptop', '/placeholder.svg?height=300&width=400'),
('Gaming Laptop', 'Electronics', 1599.99, 'Powerful gaming laptop with RTX GPU', '/placeholder.svg?height=300&width=400'),
('Smartphone X', 'Electronics', 799.99, 'Latest smartphone with advanced features', '/placeholder.svg?height=300&width=400'),
('Smartphone Y', 'Electronics', 599.99, 'Mid-range smartphone with great value', '/placeholder.svg?height=300&width=400')
ON CONFLICT DO NOTHING;

-- Insert product specifications
INSERT INTO product_specifications (product_id, spec_name, spec_value) VALUES
(1, 'Processor', 'Intel i7-13700H'),
(1, 'RAM', '16GB'),
(1, 'Storage', '512GB SSD'),
(1, 'Display', '15.6" 2.5K'),
(1, 'Battery', '15 hours'),
(2, 'Processor', 'Apple M2'),
(2, 'RAM', '8GB'),
(2, 'Storage', '256GB SSD'),
(2, 'Display', '13.3" Retina'),
(2, 'Battery', '18 hours'),
(3, 'Processor', 'Intel i9-13900HX'),
(3, 'RAM', '32GB'),
(3, 'Storage', '1TB SSD'),
(3, 'Display', '17.3" 4K 144Hz'),
(3, 'Battery', '8 hours'),
(4, 'Processor', 'Snapdragon 8 Gen 2'),
(4, 'RAM', '12GB'),
(4, 'Storage', '256GB'),
(4, 'Display', '6.7" AMOLED 120Hz'),
(4, 'Camera', '50MP main'),
(5, 'Processor', 'Snapdragon 7 Gen 1'),
(5, 'RAM', '8GB'),
(5, 'Storage', '128GB'),
(5, 'Display', '6.5" AMOLED 90Hz'),
(5, 'Camera', '48MP main')
ON CONFLICT DO NOTHING;
