import React from 'react';
import PropTypes from 'prop-types';
import styles from './CohortDetails.module.css';

class CohortDetails extends React.Component {
  render() {
    const { cohort } = this.props;
    const statusClass = cohort.status === 'ongoing' ? styles.ongoing : styles.completed;

    return (
      <div className={styles.box}>
        <h3 className={statusClass}>{cohort.code}</h3>
        <dl>
          <dt>Name</dt>
          <dd>{cohort.name}</dd>
          <dt>Status</dt>
          <dd>{cohort.status}</dd>
        </dl>
      </div>
    );
  }
}

CohortDetails.propTypes = {
  cohort: PropTypes.object.isRequired
};

export default CohortDetails;
