CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_resources_type ON Resources(type);
CREATE INDEX idx_supportgroups_name ON SupportGroups(name);
CREATE INDEX idx_messages_sender_id ON Messages(sender_id);
CREATE INDEX idx_messages_group_id ON Messages(group_id);
CREATE INDEX idx_wellbeingtools_type ON WellBeingTools(type);