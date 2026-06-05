import React, { useState } from 'react';
import { ActivityIndicator, Button, FlatList, Text, View, StyleSheet } from 'react-native';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);

  const loadData = (pageNumber) => {
    setIsLoading(true);
    fetch(`https://api.rb.asu.ru/news/${pageNumber}`)
      .then(response => response.json())
      .then(json => setData(json.Data))
      .catch(error => console.error(error))
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleNextPage = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadData(nextPage);
  };

  const handlePrevPage = () => {
    if (page > 1) {
      const prevPage = page - 1;
      setPage(prevPage);
      loadData(prevPage);
    }
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={styles.buttonC}>
          <Button 
            title='Назад' 
            onPress={handlePrevPage}
            disabled={page === 1}
          />
          <Text style={styles.Textin}>Страница: {page}</Text>
          <Button 
            title='Вперёд' 
            onPress={handleNextPage}
          />
        </View>
      )}
      
      <FlatList 
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.newsItem}>
            <Text style={styles.category}>{item.Category}</Text>
            <Text style={styles.title}>{item.Name}</Text>
          </View>
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
    paddingTop: 20,
  },
  buttonC: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
    top: 10,
    paddingHorizontal: 5,
  },
  Textin: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  newsItem: {
    backgroundColor: 'white',
    padding: 5,
    marginVertical: 5,
    marginHorizontal: 10,
  },
  category: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    lineHeight: 20,
  },
});