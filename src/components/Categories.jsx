import Card from "./Card";

const Categories = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 px-10 py-20">
      <Card title="20%" subtitle="This is card 1" />
      <Card title="30%" subtitle="This is card 2" />
      <Card title="40%" subtitle="This is card 3" />
    </div>
  );
};

export default Categories;
