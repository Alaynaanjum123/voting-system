-- Views and reporting queries for VoteSecure system
-- This script creates useful views for reporting and analytics

-- View for election overview
CREATE OR REPLACE VIEW election_overview AS
SELECT 
    e.id,
    e.title,
    e.description,
    e.position,
    e.start_date,
    e.end_date,
    e.status,
    COUNT(DISTINCT c.id) as candidate_count,
    COUNT(DISTINCT v.id) as total_votes,
    COUNT(DISTINCT v.user_id) as unique_voters,
    CASE 
        WHEN e.status = 'active' AND COUNT(DISTINCT v.user_id) > 0 THEN
            ROUND((COUNT(DISTINCT v.user_id)::NUMERIC / (SELECT COUNT(*) FROM users WHERE registration_status = 'verified')::NUMERIC) * 100, 2)
        ELSE 0
    END as turnout_percentage
FROM elections e
LEFT JOIN candidates c ON e.id = c.election_id
LEFT JOIN votes v ON e.id = v.election_id
GROUP BY e.id, e.title, e.description, e.position, e.start_date, e.end_date, e.status
ORDER BY e.start_date DESC;

-- View for candidate performance
CREATE OR REPLACE VIEW candidate_performance AS
SELECT 
    c.id,
    c.full_name,
    c.political_party,
    e.title as election_title,
    e.position,
    COUNT(v.id) as vote_count,
    RANK() OVER (PARTITION BY c.election_id ORDER BY COUNT(v.id) DESC) as ranking
FROM candidates c
JOIN elections e ON c.election_id = e.id
LEFT JOIN votes v ON c.id = v.candidate_id
GROUP BY c.id, c.full_name, c.political_party, e.title, e.position, c.election_id
ORDER BY e.id, vote_count DESC;

-- View for voter participation
CREATE OR REPLACE VIEW voter_participation AS
SELECT 
    u.id,
    u.first_name,
    u.last_name,
    u.email,
    u.registration_status,
    u.political_party,
    u.created_at as registration_date,
    COUNT(v.id) as elections_participated,
    MAX(v.cast_at) as last_vote_date
FROM users u
LEFT JOIN votes v ON u.id = v.user_id
WHERE u.registration_status = 'verified'
GROUP BY u.id, u.first_name, u.last_name, u.email, u.registration_status, u.political_party, u.created_at
ORDER BY elections_participated DESC, u.last_name;

-- View for real-time election results
CREATE OR REPLACE VIEW live_election_results AS
SELECT 
    e.id as election_id,
    e.title as election_title,
    e.status as election_status,
    c.id as candidate_id,
    c.full_name as candidate_name,
    c.political_party,
    COUNT(v.id) as current_votes,
    RANK() OVER (PARTITION BY e.id ORDER BY COUNT(v.id) DESC) as current_ranking,
    CASE 
        WHEN (SELECT COUNT(*) FROM votes WHERE election_id = e.id) > 0 THEN
            ROUND((COUNT(v.id)::NUMERIC / (SELECT COUNT(*) FROM votes WHERE election_id = e.id)::NUMERIC) * 100, 2)
        ELSE 0
    END as vote_percentage
FROM elections e
JOIN candidates c ON e.id = c.election_id
LEFT JOIN votes v ON c.id = v.candidate_id
WHERE e.status IN ('active', 'completed')
GROUP BY e.id, e.title, e.status, c.id, c.full_name, c.political_party
ORDER BY e.id, current_votes DESC;

-- View for audit trail summary
CREATE OR REPLACE VIEW audit_summary AS
SELECT 
    DATE(timestamp) as audit_date,
    election_id,
    action,
    COUNT(*) as action_count,
    COUNT(DISTINCT ip_address) as unique_ips
FROM vote_audit_log
GROUP BY DATE(timestamp), election_id, action
ORDER BY audit_date DESC, election_id, action;

-- View for system health metrics
CREATE OR REPLACE VIEW system_health AS
SELECT 
    'Total Users' as metric,
    COUNT(*)::TEXT as value,
    'users' as category
FROM users
UNION ALL
SELECT 
    'Verified Voters' as metric,
    COUNT(*)::TEXT as value,
    'users' as category
FROM users WHERE registration_status = 'verified'
UNION ALL
SELECT 
    'Pending Registrations' as metric,
    COUNT(*)::TEXT as value,
    'users' as category
FROM users WHERE registration_status = 'pending'
UNION ALL
SELECT 
    'Active Elections' as metric,
    COUNT(*)::TEXT as value,
    'elections' as category
FROM elections WHERE status = 'active'
UNION ALL
SELECT 
    'Total Votes Cast' as metric,
    COUNT(*)::TEXT as value,
    'votes' as category
FROM votes
UNION ALL
SELECT 
    'Votes Today' as metric,
    COUNT(*)::TEXT as value,
    'votes' as category
FROM votes WHERE DATE(cast_at) = CURRENT_DATE;
