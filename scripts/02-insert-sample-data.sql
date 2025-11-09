-- Sample data for VoteSecure system
-- This script populates the database with initial data for testing

-- Insert default admin user
INSERT INTO admin_users (email, password_hash, admin_code, full_name, role) VALUES
('admin@votesecure.com', '$2b$10$example_hash_replace_with_real_hash', 'ADMIN2024', 'System Administrator', 'super_admin'),
('election.manager@votesecure.com', '$2b$10$example_hash_replace_with_real_hash', 'ADMIN2024', 'Election Manager', 'admin');

-- Insert sample elections
INSERT INTO elections (title, description, position, start_date, end_date, status, created_by) VALUES
('Presidential Election 2024', 'Choose the next President of the United States', 'President', '2024-01-15 08:00:00', '2024-01-30 20:00:00', 'active', 1),
('Local Council Elections', 'Select your local council representatives', 'Council Member', '2024-02-01 08:00:00', '2024-02-15 20:00:00', 'upcoming', 1),
('State Governor Election', 'Choose your state governor', 'Governor', '2024-03-01 08:00:00', '2024-03-15 20:00:00', 'upcoming', 1);

-- Insert sample candidates for Presidential Election
INSERT INTO candidates (election_id, full_name, political_party, biography, display_order) VALUES
(1, 'John Smith', 'Democratic Party', 'Former Senator with 20 years of public service experience. Focused on healthcare reform, climate action, and economic equality.', 1),
(1, 'Sarah Johnson', 'Republican Party', 'Business leader and former Governor with proven leadership record. Advocates for fiscal responsibility and job creation.', 2),
(1, 'Mike Davis', 'Independent', 'Community organizer focused on grassroots change and reform. Supports campaign finance reform and government transparency.', 3),
(1, 'Lisa Chen', 'Green Party', 'Environmental scientist and activist. Champions renewable energy and sustainable development policies.', 4);

-- Insert sample candidates for Local Council Elections
INSERT INTO candidates (election_id, full_name, political_party, biography, display_order) VALUES
(2, 'Robert Wilson', 'Independent', 'Local business owner with 15 years of community involvement. Focuses on infrastructure and local economic development.', 1),
(2, 'Maria Rodriguez', 'Democratic Party', 'Former school board member advocating for education funding and community programs.', 2),
(2, 'James Thompson', 'Republican Party', 'Retired police chief committed to public safety and efficient government services.', 3),
(2, 'Angela Foster', 'Independent', 'Urban planner specializing in sustainable city development and public transportation.', 4),
(2, 'David Kim', 'Democratic Party', 'Healthcare administrator focused on improving local healthcare access and affordability.', 5),
(2, 'Patricia Brown', 'Republican Party', 'Small business advocate promoting economic growth and reduced regulations.', 6);

-- Insert sample verified users (voters)
INSERT INTO users (
    first_name, last_name, email, password_hash, date_of_birth, gender, phone_number,
    street_address, city, state, zip_code, citizenship_status, voter_id_number,
    political_party, registration_status
) VALUES
('Alice', 'Brown', 'alice.brown@email.com', '$2b$10$example_hash_replace_with_real_hash', '1985-03-15', 'female', '+1-555-0101',
 '123 Main Street', 'Springfield', 'IL', '62701', 'us-citizen-birth', 'VID001234567', 'Democratic Party', 'verified'),

('Bob', 'Wilson', 'bob.wilson@email.com', '$2b$10$example_hash_replace_with_real_hash', '1978-07-22', 'male', '+1-555-0102',
 '456 Oak Avenue', 'Springfield', 'IL', '62702', 'us-citizen-birth', 'VID001234568', 'Republican Party', 'verified'),

('Carol', 'Davis', 'carol.davis@email.com', '$2b$10$example_hash_replace_with_real_hash', '1992-11-08', 'female', '+1-555-0103',
 '789 Pine Road', 'Springfield', 'IL', '62703', 'us-citizen-naturalized', 'VID001234569', 'Independent', 'verified'),

('Daniel', 'Martinez', 'daniel.martinez@email.com', '$2b$10$example_hash_replace_with_real_hash', '1988-05-30', 'male', '+1-555-0104',
 '321 Elm Street', 'Springfield', 'IL', '62704', 'us-citizen-birth', 'VID001234570', 'Green Party', 'verified'),

('Emma', 'Johnson', 'emma.johnson@email.com', '$2b$10$example_hash_replace_with_real_hash', '1995-09-12', 'female', '+1-555-0105',
 '654 Maple Drive', 'Springfield', 'IL', '62705', 'us-citizen-birth', 'VID001234571', NULL, 'pending');

-- Insert system settings
INSERT INTO system_settings (setting_key, setting_value, description, updated_by) VALUES
('allow_registration_during_election', 'false', 'Whether to allow new voter registrations while elections are active', 1),
('require_voter_id_verification', 'true', 'Require voter ID verification for all registrations', 1),
('max_votes_per_election', '1', 'Maximum number of votes allowed per user per election', 1),
('vote_encryption_enabled', 'true', 'Enable cryptographic encryption for all votes', 1),
('audit_logging_enabled', 'true', 'Enable comprehensive audit logging for all actions', 1),
('email_notifications_enabled', 'true', 'Send email notifications for registration and voting confirmations', 1);

-- Insert sample vote audit entries
INSERT INTO vote_audit_log (election_id, action, details) VALUES
(1, 'election_created', '{"election_title": "Presidential Election 2024", "created_by": "admin@votesecure.com"}'),
(1, 'candidate_added', '{"candidate_name": "John Smith", "party": "Democratic Party"}'),
(1, 'candidate_added', '{"candidate_name": "Sarah Johnson", "party": "Republican Party"}'),
(1, 'election_activated', '{"election_id": 1, "activation_time": "2024-01-15T08:00:00Z"}');
