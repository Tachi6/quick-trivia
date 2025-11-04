import { Setting } from '../components/Setting';

export const Settings = () => {
  return (
    <section className="content settings">
      <Setting label="Total time" type="time" options={['60 seconds', '30 seconds']} />
      <Setting
        label="Category"
        type="category"
        options={['General', 'History', 'Geography', 'Science & Nature', 'Sports', 'All categories']}
      />
      <Setting label="Difficuty" type="difficulty" options={['Easy', 'Medium', 'Hard']} />
      <Setting label="Question type" type="type" options={['All types', 'Only multiple']} />
    </section>
  );
};
