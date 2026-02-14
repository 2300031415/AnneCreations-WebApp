import PropTypes from 'prop-types';
import React, { useCallback, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import YoutubePlayer from 'react-native-youtube-iframe';
import { COLORS } from '../styles/globals';

const AccordionItem = ({ question, image, videoId, isActive, onToggle }) => {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef(null);





  return (
    <View style={styles.container}>
      {/* Accordion Header */}
      <TouchableOpacity onPress={onToggle} style={styles.accordionHeader}>
        <View style={styles.textWrapper}>
          <Text style={styles.accordionQuestion}>{question}</Text>
        </View>
        <View style={styles.iconContainer}>
          <MaterialIcons
            name={isActive ? 'expand-less' : 'expand-more'}
            size={25}
            color={COLORS.secondary}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>

      {/* Accordion Content */}
      {isActive && (
        <View style={styles.accordionContent}>
          {videoId ? (
            <YoutubePlayer
              ref={playerRef}
              height={200}
              width={'100%'}
              play={playing}
              mute={false}
              forceAndroidAutoplay={false}
              videoId={videoId}
             
         
           
              initialPlayerParams={{
                controls: true,
                modestbranding: true,
                rel: false,
                preventFullScreen: false,
                start: 0,
                end: 0,
              }}
            />
          ) : (
            <Image source={image} style={styles.image} />
          )}

          {/* Optional: Play / Pause toggle */}
          {/* {videoId && (
            <TouchableOpacity
              style={styles.playButton}
              onPress={() => setPlaying((prev) => !prev)}
            >
              <Text style={styles.playButtonText}>
                {playing ? 'Pause Video' : 'Play Video'}
              </Text>
            </TouchableOpacity>
          )} */}
        </View>
      )}
    </View>
  );
};

// ✅ PropTypes
AccordionItem.propTypes = {
  question: PropTypes.string.isRequired,
  image: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.shape({ uri: PropTypes.string }),
  ]),
  videoId: PropTypes.string,
  isActive: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  accordionHeader: {
    backgroundColor: COLORS.secondary,
    padding: 20,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    position: 'relative',
  },
  accordionQuestion: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  accordionContent: {
    backgroundColor: COLORS.secondary,
    padding: 20,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  iconContainer: {
    width: 30,
    height: 30,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 15,
    right: 15,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  playButton: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  playButtonText: {
    color: COLORS.secondary,
    fontWeight: 'bold',
  },
});

export default AccordionItem;
