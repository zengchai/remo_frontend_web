import { Layout, Card, Row, Col } from "antd";

const { Content, Footer } = Layout;

const features = [
  {
    title: "Real-time Collaboration",
    desc: "Work together seamlessly with instant updates and notifications.",
    icon: (
      <span className="text-4xl text-primary">
        <i className="fa-solid fa-users"></i>
      </span>
    ),
  },
  {
    title: "Secure & Reliable",
    desc: "Your data is protected with industry-leading security standards.",
    icon: (
      <span className="text-4xl text-success">
        <i className="fa-solid fa-shield-halved"></i>
      </span>
    ),
  },
  {
    title: "Easy Integration",
    desc: "Connect with your favorite tools and platforms effortlessly.",
    icon: (
      <span className="text-4xl text-secondary">
        <i className="fa-solid fa-plug"></i>
      </span>
    ),
  },
];

const Landing = () => {
  return (
    <Layout className="min-h-screen  dark:text-white pt-[100px]">
      <Content className="flex flex-col items-center justify-center flex-1 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-extrabold drop-shadow-lg mb-4">
            Welcome, Admin!
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
            Manage your platform with{" "}
            <span className="font-semibold  text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 ">
              ReMo Admin
            </span>
            . Monitor, control, and optimize your team's productivity with ease.
          </p>
        </div>
        <section id="features" className="w-full max-w-6xl mt-4">
          <Row gutter={[24, 24]} justify="center">
            {features.map((feature, idx) => (
              <Col xs={24} md={8} key={idx}>
                <Card
                  className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
                  bordered={false}
                  cover={
                    <div className="flex justify-center mt-6">
                      {feature.icon}
                    </div>
                  }
                >
                  <Card.Meta
                    title={
                      <span className="text-xl font-semibold">
                        {feature.title}
                      </span>
                    }
                    description={
                      <span className="text-gray-600">{feature.desc}</span>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      </Content>
      <Footer className="text-center text-gray-500 text-sm bg-transparent mt-8">
        &copy; {new Date().getFullYear()} ReMo Admin. All rights reserved.
      </Footer>
    </Layout>
  );
};

export default Landing;
