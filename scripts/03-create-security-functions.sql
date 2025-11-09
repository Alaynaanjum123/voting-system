-- Security functions and procedures for VoteSecure system
-- This script creates functions for secure voting operations

-- Function to hash voter ID for privacy
CREATE OR REPLACE FUNCTION hash_voter_id(voter_id TEXT, salt TEXT DEFAULT 'votesecure_salt_2024')
RETURNS TEXT AS $$
BEGIN
    RETURN encode(digest(voter_id || salt, 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql;

-- Function to generate secure vote hash
CREATE OR REPLACE FUNCTION generate_vote_hash(
    p_election_id INTEGER,
    p_candidate_id INTEGER,
    p_user_id INTEGER,
    p_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
RETURNS TEXT AS $$
DECLARE
    vote_string TEXT;
BEGIN
    vote_string := p_election_id::TEXT || '|' || p_candidate_id::TEXT || '|' || 
                   p_user_id::TEXT || '|' || extract(epoch from p_timestamp)::TEXT;
    RETURN encode(digest(vote_string || 'votesecure_vote_salt_2024', 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql;

-- Function to cast a vote securely
CREATE OR REPLACE FUNCTION cast_vote(
    p_election_id INTEGER,
    p_candidate_id INTEGER,
    p_user_id INTEGER,
    p_ip_address INET DEFAULT NULL,
    p_user_agent TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
    vote_hash TEXT;
    election_status TEXT;
    user_status TEXT;
    existing_vote_count INTEGER;
    result JSONB;
BEGIN
    -- Check if election is active
    SELECT status INTO election_status FROM elections WHERE id = p_election_id;
    IF election_status != 'active' THEN
        RETURN jsonb_build_object('success', false, 'error', 'Election is not active');
    END IF;
    
    -- Check if user is verified
    SELECT registration_status INTO user_status FROM users WHERE id = p_user_id;
    IF user_status != 'verified' THEN
        RETURN jsonb_build_object('success', false, 'error', 'User is not verified to vote');
    END IF;
    
    -- Check if user has already voted in this election
    SELECT COUNT(*) INTO existing_vote_count 
    FROM votes 
    WHERE election_id = p_election_id AND user_id = p_user_id;
    
    IF existing_vote_count > 0 THEN
        RETURN jsonb_build_object('success', false, 'error', 'User has already voted in this election');
    END IF;
    
    -- Generate secure vote hash
    vote_hash := generate_vote_hash(p_election_id, p_candidate_id, p_user_id);
    
    -- Insert the vote
    INSERT INTO votes (election_id, candidate_id, user_id, vote_hash, ip_address, user_agent)
    VALUES (p_election_id, p_candidate_id, p_user_id, vote_hash, p_ip_address, p_user_agent);
    
    -- Log the vote in audit trail
    INSERT INTO vote_audit_log (election_id, action, details, ip_address)
    VALUES (p_election_id, 'vote_cast', 
            jsonb_build_object(
                'user_id', p_user_id,
                'candidate_id', p_candidate_id,
                'vote_hash', vote_hash
            ), 
            p_ip_address);
    
    RETURN jsonb_build_object(
        'success', true, 
        'vote_hash', vote_hash,
        'message', 'Vote cast successfully'
    );
END;
$$ LANGUAGE plpgsql;

-- Function to get election results
CREATE OR REPLACE FUNCTION get_election_results(p_election_id INTEGER)
RETURNS TABLE (
    candidate_id INTEGER,
    candidate_name TEXT,
    political_party TEXT,
    vote_count BIGINT,
    percentage NUMERIC(5,2)
) AS $$
DECLARE
    total_votes BIGINT;
BEGIN
    -- Get total votes for the election
    SELECT COUNT(*) INTO total_votes FROM votes WHERE election_id = p_election_id;
    
    -- Return results
    RETURN QUERY
    SELECT 
        c.id,
        c.full_name,
        c.political_party,
        COALESCE(v.vote_count, 0) as vote_count,
        CASE 
            WHEN total_votes > 0 THEN 
                ROUND((COALESCE(v.vote_count, 0)::NUMERIC / total_votes::NUMERIC) * 100, 2)
            ELSE 0
        END as percentage
    FROM candidates c
    LEFT JOIN (
        SELECT candidate_id, COUNT(*) as vote_count
        FROM votes 
        WHERE election_id = p_election_id
        GROUP BY candidate_id
    ) v ON c.id = v.candidate_id
    WHERE c.election_id = p_election_id
    ORDER BY COALESCE(v.vote_count, 0) DESC;
END;
$$ LANGUAGE plpgsql;

-- Function to verify vote integrity
CREATE OR REPLACE FUNCTION verify_vote_integrity(p_vote_id INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
    stored_hash TEXT;
    calculated_hash TEXT;
    vote_record RECORD;
BEGIN
    -- Get vote record
    SELECT v.*, v.cast_at INTO vote_record
    FROM votes v
    WHERE v.id = p_vote_id;
    
    IF NOT FOUND THEN
        RETURN FALSE;
    END IF;
    
    -- Get stored hash
    stored_hash := vote_record.vote_hash;
    
    -- Calculate expected hash
    calculated_hash := generate_vote_hash(
        vote_record.election_id,
        vote_record.candidate_id,
        vote_record.user_id,
        vote_record.cast_at
    );
    
    -- Compare hashes
    RETURN stored_hash = calculated_hash;
END;
$$ LANGUAGE plpgsql;

-- Function to get voter statistics
CREATE OR REPLACE FUNCTION get_voter_statistics()
RETURNS JSONB AS $$
DECLARE
    stats JSONB;
BEGIN
    SELECT jsonb_build_object(
        'total_registered_voters', (SELECT COUNT(*) FROM users WHERE registration_status = 'verified'),
        'pending_registrations', (SELECT COUNT(*) FROM users WHERE registration_status = 'pending'),
        'total_votes_cast', (SELECT COUNT(*) FROM votes),
        'active_elections', (SELECT COUNT(*) FROM elections WHERE status = 'active'),
        'upcoming_elections', (SELECT COUNT(*) FROM elections WHERE status = 'upcoming'),
        'completed_elections', (SELECT COUNT(*) FROM elections WHERE status = 'completed')
    ) INTO stats;
    
    RETURN stats;
END;
$$ LANGUAGE plpgsql;
