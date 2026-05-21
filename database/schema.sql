-- 灵枢 (LuckyDS) 数据库架构
-- PostgreSQL 16+

-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email_encrypted TEXT NOT NULL UNIQUE,
  phone_hash TEXT,
  name TEXT NOT NULL DEFAULT '探索者',
  password_hash TEXT NOT NULL,
  avatar_url TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  is_premium BOOLEAN DEFAULT FALSE,
  premium_expires_at TIMESTAMPTZ,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'advisor', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 用户出生信息表（AES加密存储）
CREATE TABLE birth_charts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  birth_year INTEGER NOT NULL,
  birth_month INTEGER NOT NULL,
  birth_day INTEGER NOT NULL,
  birth_hour INTEGER NOT NULL,
  birth_minute INTEGER DEFAULT 0,
  birth_place_encrypted TEXT,
  gender TEXT CHECK (gender IN ('male', 'female')),
  chart_type TEXT CHECK (chart_type IN ('bazi', 'ziwei', 'astrology', 'composite')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_birth_charts_user ON birth_charts(user_id);

-- 每日运势记录
CREATE TABLE fortune_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  record_date DATE NOT NULL DEFAULT CURRENT_DATE,
  sign_type TEXT CHECK (sign_type IN ('zodiac', 'chinese_zodiac')),
  sign_value TEXT NOT NULL,
  overall_score INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_fortune_user_date ON fortune_records(user_id, record_date);

-- 塔罗牌记录
CREATE TABLE tarot_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  spread_type TEXT DEFAULT 'single',
  cards_data JSONB NOT NULL,
  question TEXT,
  is_paid BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_tarot_user ON tarot_readings(user_id);

-- 梦境记录
CREATE TABLE dream_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  keyword TEXT NOT NULL,
  description TEXT,
  interpretation TEXT,
  source TEXT DEFAULT 'traditional',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 八字/命理报告
CREATE TABLE bazi_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  chart_id UUID REFERENCES birth_charts(id),
  report_type TEXT CHECK (report_type IN ('bazi', 'ziwei', 'astrology', 'life_number')),
  is_paid BOOLEAN DEFAULT FALSE,
  report_data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI对话记录
CREATE TABLE ai_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'default',
  messages JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 订单/支付记录
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL UNIQUE,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'CNY',
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'refunded', 'cancelled')),
  payment_method TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_orders_user ON orders(user_id);

-- 入驻命理师表
CREATE TABLE advisors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  real_name_encrypted TEXT NOT NULL,
  id_card_encrypted TEXT,
  specialties TEXT[],
  experience_years INTEGER,
  certification TEXT,
  bio TEXT,
  consultation_price DECIMAL(10, 2),
  is_verified BOOLEAN DEFAULT FALSE,
  rating_avg DECIMAL(2, 1),
  total_consultations INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 咨询预约
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  advisor_id UUID REFERENCES advisors(id),
  scheduled_at TIMESTAMPTZ,
  duration_minutes INTEGER DEFAULT 30,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  price DECIMAL(10, 2),
  platform_commission DECIMAL(10, 2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 课程表
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  instructor TEXT NOT NULL,
  category TEXT,
  description TEXT,
  price DECIMAL(10, 2),
  duration_hours INTEGER,
  lesson_count INTEGER,
  cover_image TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  student_count INTEGER DEFAULT 0,
  rating_avg DECIMAL(2, 1),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 用户课程购买记录
CREATE TABLE course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id),
  progress_percent INTEGER DEFAULT 0,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, course_id)
);

-- 商品表
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  description TEXT,
  price DECIMAL(10, 2),
  stock INTEGER DEFAULT 0,
  image_url TEXT,
  sales_count INTEGER DEFAULT 0,
  rating_avg DECIMAL(2, 1),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 心理测试记录
CREATE TABLE psych_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  test_type TEXT CHECK (test_type IN ('mbti', 'emotion', 'personality')),
  answers JSONB,
  result TEXT,
  result_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 定时任务：清理过期会话
CREATE OR REPLACE FUNCTION cleanup_old_sessions()
RETURNS void AS $$
BEGIN
  DELETE FROM ai_chat_sessions WHERE updated_at < NOW() - INTERVAL '90 days';
END;
$$ LANGUAGE plpgsql;

-- 更新 updated_at 触发器
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();
